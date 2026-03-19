---
title: Building AI Agent Workflows with Python & TypeScript
slug: building-ai-agent-workflows-python-typescript
excerpt: Eksplorasi workflow AI agent dari perencanaan, retrieval, eksekusi, sampai evaluasi kualitas output.
date: 2025-02-09
tags: AI, LLM, Learning
published: true
---

Akhir-akhir ini, AI agent lagi booming di kalangan developer dan engineer.
AI agent bukan cuma model LLM yang menjawab pertanyaan, tapi sistem yang bisa mengambil keputusan,
memakai tools, dan menyelesaikan tugas secara bertahap.

## Kenapa Workflow Penting

Workflow adalah fondasi agar agent tidak asal menjawab.
Dengan alur yang jelas, kamu bisa mengontrol konteks, validasi, dan kualitas hasil.

## Arsitektur Dasar

1. Planner untuk membagi tujuan jadi langkah-langkah.
2. Retriever untuk mengambil konteks yang relevan.
3. Executor untuk menjalankan langkah dengan tools.
4. Reviewer untuk mengecek kualitas sebelum hasil dikirim.

## Contoh Orkestrasi Sederhana

```ts
type Task = { goal: string; context: string[] };

async function runAgentWorkflow(task: Task) {
	const plan = await planner(task.goal);
	const docs = await retriever(plan.query);
	const output = await executor(plan.steps, docs);
	const review = await reviewer(output);

	if (!review.passed) {
		return { status: 'retry', reason: review.reason };
	}

	return { status: 'done', output };
}
```

## Penutup

Mulailah dari workflow kecil.
Tambahkan observability, evaluasi, dan guardrail seiring bertambahnya kompleksitas produk.
