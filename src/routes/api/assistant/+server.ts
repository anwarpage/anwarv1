import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { assistantContext } from '$lib/server/assistant-context';
import type { RequestHandler } from './$types';

type ChatMessage = {
	role: 'user' | 'assistant';
	content: string;
};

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

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = await request.json();
		const messages = parseChatMessages((body as { messages?: unknown }).messages);

		const apiKey = env.GROQ_API_KEY;

		if (!apiKey) {
			return json(
				{
					error:
						'Missing GROQ_API_KEY. Add it in your local .env and in Vercel environment variables.'
				},
				{ status: 500 }
			);
		}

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
			})
		});

		const data = await response.json();

		if (!response.ok) {
			return json(
				{
					error: data?.error?.message || `Groq API request failed with status ${response.status}`
				},
				{ status: response.status }
			);
		}

		const reply = data?.choices?.[0]?.message?.content ?? 'Sorry, I could not generate a response.';

		return json({ reply });
	} catch (error) {
		console.error('Assistant API error:', error);

		return json(
			{
				error: error instanceof Error ? error.message : 'Internal server error.'
			},
			{ status: 500 }
		);
	}
};
