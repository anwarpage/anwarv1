import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { assistantContext } from '$lib/server/assistant-context';
import { consumeRateLimit } from '$lib/server/rate-limit';
import type { RequestHandler } from './$types';

type ChatMessage = {
	role: 'user' | 'assistant';
	content: string;
};

type GroqErrorPayload = {
	error?: unknown;
};

type GroqSuccessPayload = {
	choices?: Array<{
		message?: {
			content?: string;
		};
	}>;
};

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const MAX_MESSAGES_PER_REQUEST = 24;
const MAX_MESSAGE_LENGTH = 2_000;
const MAX_TOTAL_CONTENT_LENGTH = 12_000;
const ASSISTANT_TIMEOUT_MS = 20_000;
const GENERIC_ERROR_MESSAGE = 'Assistant is temporarily unavailable. Please try again later.';
const ASSISTANT_RATE_LIMIT_NAMESPACE = 'assistant-api';

function getClientIdentifier(request: Request) {
	const forwardedFor = request.headers.get('x-forwarded-for');
	const firstForwardedIp = forwardedFor
		?.split(',')
		.map((item) => item.trim())
		.filter(Boolean)[0];
	const realIp = request.headers.get('x-real-ip')?.trim();
	const cfIp = request.headers.get('cf-connecting-ip')?.trim();

	if (firstForwardedIp || realIp || cfIp) {
		return `ip:${firstForwardedIp || realIp || cfIp}`;
	}

	const fingerprintRaw = [
		request.headers.get('user-agent')?.trim() || 'unknown-ua',
		request.headers.get('accept-language')?.trim() || 'unknown-lang'
	].join('|');
	let hash = 2_166_136_261;
	for (let index = 0; index < fingerprintRaw.length; index += 1) {
		hash ^= fingerprintRaw.charCodeAt(index);
		hash +=
			(hash << 1) +
			(hash << 4) +
			(hash << 7) +
			(hash << 8) +
			(hash << 24);
	}
	const normalizedHash = (hash >>> 0).toString(36);

	return `fp:${normalizedHash}`;
}

function parseChatMessages(input: unknown) {
	if (!Array.isArray(input)) return [] as ChatMessage[];

	return input
		.filter((item): item is ChatMessage => {
			if (!item || typeof item !== 'object') return false;

			const role = (item as { role?: unknown }).role;
			const content = (item as { content?: unknown }).content;

			return (role === 'user' || role === 'assistant') && typeof content === 'string';
		})
		.map((message) => ({
			role: message.role,
			content: message.content.trim()
		}))
		.filter((message) => message.content.length > 0);
}

function getReplyFromGroqPayload(data: unknown) {
	if (!data || typeof data !== 'object') return null;

	const payload = data as GroqSuccessPayload;
	const reply = payload.choices?.[0]?.message?.content;

	return typeof reply === 'string' && reply.trim().length > 0
		? reply
		: 'Sorry, I could not generate a response.';
}

function getUpstreamError(data: unknown) {
	if (!data || typeof data !== 'object') return null;
	return (data as GroqErrorPayload).error ?? null;
}

export const POST: RequestHandler = async ({ request }) => {
	const clientId = getClientIdentifier(request);
	const rateLimit = await consumeRateLimit({
		namespace: ASSISTANT_RATE_LIMIT_NAMESPACE,
		identifier: clientId,
		limit: RATE_LIMIT_MAX_REQUESTS,
		windowMs: RATE_LIMIT_WINDOW_MS
	});

	if (!rateLimit.allowed) {
		return json(
			{
				error: 'Too many requests. Please try again in a moment.'
			},
			{
				status: 429,
				headers: {
					'Retry-After': String(rateLimit.retryAfterSeconds),
					'X-RateLimit-Limit': String(rateLimit.limit),
					'X-RateLimit-Remaining': String(rateLimit.remaining),
					'X-RateLimit-Reset': String(Math.ceil(rateLimit.resetAt / 1_000))
				}
			}
		);
	}

	try {
		const body = await request.json();
		const messages = parseChatMessages((body as { messages?: unknown }).messages);
		const totalContentLength = messages.reduce((sum, message) => sum + message.content.length, 0);

		if (messages.length === 0) {
			return json({ error: 'Message is required.' }, { status: 400 });
		}

		if (messages.length > MAX_MESSAGES_PER_REQUEST) {
			return json({ error: 'Too many messages in one request.' }, { status: 400 });
		}

		if (messages.some((message) => message.content.length > MAX_MESSAGE_LENGTH)) {
			return json(
				{
					error: `Each message must be at most ${MAX_MESSAGE_LENGTH} characters.`
				},
				{ status: 400 }
			);
		}

		if (totalContentLength > MAX_TOTAL_CONTENT_LENGTH) {
			return json(
				{
					error: `Total message content must be at most ${MAX_TOTAL_CONTENT_LENGTH} characters.`
				},
				{ status: 400 }
			);
		}

		const apiKey = env.GROQ_API_KEY;

		if (!apiKey) {
			console.error('Assistant API misconfigured: GROQ_API_KEY is missing.');
			return json({ error: GENERIC_ERROR_MESSAGE }, { status: 500 });
		}

		const abortController = new AbortController();
		const timeout = setTimeout(() => abortController.abort(), ASSISTANT_TIMEOUT_MS);

		const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: 'llama-3.3-70b-versatile',
				temperature: 0.3,
				messages: [
					{
						role: 'system',
						content: assistantContext
					},
					...messages
				]
			}),
			signal: abortController.signal
		}).finally(() => {
			clearTimeout(timeout);
		});

		let data: unknown = null;
		try {
			data = await response.json();
		} catch {
			data = null;
		}

		if (!response.ok) {
			console.error('Assistant upstream request failed.', {
				status: response.status,
				clientId,
				upstreamError: getUpstreamError(data)
			});

			return json({ error: GENERIC_ERROR_MESSAGE }, { status: 502 });
		}

		const reply = getReplyFromGroqPayload(data) ?? 'Sorry, I could not generate a response.';
		return json({ reply });
	} catch (error) {
		console.error('Assistant API error.', { clientId, error });
		return json({ error: GENERIC_ERROR_MESSAGE }, { status: 500 });
	}
};
