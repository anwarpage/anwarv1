import { json } from '@sveltejs/kit';
import { GROQ_API_KEY } from '$env/static/private';
import { assistantContext } from '$lib/server/assistant-context';
import type { RequestHandler } from './$types';

type ChatMessage = {
	role: 'user' | 'assistant';
	content: string;
};

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = await request.json();
		const messages: ChatMessage[] = body.messages ?? [];

		if (!GROQ_API_KEY) {
			return json({ error: 'Missing GROQ_API_KEY on server.' }, { status: 500 });
		}

		const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${GROQ_API_KEY}`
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

		if (!response.ok) {
			const errorText = await response.text();
			return json(
				{ error: `Groq API error: ${response.status} ${errorText}` },
				{ status: response.status }
			);
		}

		const data = await response.json();
		const reply = data?.choices?.[0]?.message?.content ?? 'Sorry, I could not generate a reply.';

		return json({ reply });
	} catch (error) {
		console.error('Assistant API error:', error);
		return json({ error: 'Internal server error.' }, { status: 500 });
	}
};