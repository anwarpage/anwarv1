---
title: How to Integrate AI into Your Personal Website
slug: integrate-ai-into-personal-website
excerpt: Cara menambahkan AI assistant pada website personal secara ringan, aman, dan tetap menjaga UX.
date: 2025-01-21
tags: AI, Web, Personal Branding
published: true
---

Menambahkan AI ke website personal bisa meningkatkan engagement pengunjung,
tapi implementasi yang terlalu kompleks sering membuat performa turun.

## Prinsip Implementasi

- Prioritaskan respons cepat.
- Batasi konteks yang dikirim ke model.
- Pastikan fallback saat API gagal.

## Contoh Endpoint Chat

```ts
export async function POST({ request }) {
	const { message } = await request.json();

	const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			model: 'llama-3.3-70b-versatile',
			messages: [{ role: 'user', content: message }]
		})
	});

	return new Response(await response.text(), {
		headers: { 'Content-Type': 'application/json' }
	});
}
```

## UX yang Disarankan

Jangan jadikan AI sebagai fitur utama yang menutupi profil kamu.
Letakkan sebagai fitur pendukung seperti "Ask me about my projects".
