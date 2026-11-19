---
title: SIKOPLING - Saluran Interaktif Persetujuan Lingkungan
description: A public service platform for environmental document submissions, application tracking, and consultations with government agencies.
description_id: Platform layanan publik digital untuk pengajuan dokumen lingkungan, pelacakan status permohonan, dan konsultasi dengan instansi pemerintah.
date: 2026-04-01
projectType: Freelance
category: Website
tags: Civic Tech, Public Service, Environmental Approval
image: /projects/sikopling.avif
liveUrl: https://sikopling.vercel.app/
githubUrl: https://github.com/mkaspulanwar/sikopling
team: Adhi Maulana, SP, MT., M. Kaspul Anwar | https://github.com/anwarpage, Akhmad Hafidz Ardianto | https://github.com/Hzkun001
institution: Dinas Lingkungan Hidup Provinsi Kalimantan Selatan
techStack: Svelte, JavaScript, HTML, CSS, Web Application Architecture
---

SIKOPLING is a digital public service platform designed to facilitate interactive environmental approval and consultation processes between government institutions, stakeholders, and the public.

> _"Digital transformation in the public sector is not just about moving paper to screens, but about eliminating unnecessary bureaucracy to serve citizens faster, more clearly, and transparently."_

## Problem to Solve

Build a modern civic-tech web application that streamlines environmental approval services through digital submissions, interactive consultation flows, status tracking, and transparent communication between applicants and related agencies.

## Solution Approach

The responsive Svelte application was designed around the core workflows of an environmental public service:

- **Environmental Document Submission**: Secure document uploads with client-side verification.
- **Application Status Monitoring**: Real-time stage tracking with interactive progress steppers.
- **Approval Pipeline Visualization**: Clear visual indicator of each review milestone.
- **Interactive Consultation**: Direct messaging and feedback channels between citizens and administrators.

### Architectural Highlights

Here is how the reactive state flow was structured using Svelte stores:

```javascript
// Lightweight reactive store for consultation message streams
import { writable } from 'svelte/store';

export const consultationSession = writable({
	applicationId: 'ENV-2026-0042',
	status: 'UNDER_REVIEW',
	activeReviewers: 3
});
```

## Impact & Key Outcomes

Produced a practical e-government prototype that demonstrates how digital transformation can improve public access to environmental services, reduce administrative friction, and promote transparency:

1. **Efficiency Gain**: Cut manual submission steps down by _more than 60%_.
2. **Transparent Tracking**: `100%` traceable milestones for applicants and agency officers.
3. **Responsive UI**: Lightweight bundles running smoothly across mobile and desktop.

| No  | Core Workflow Milestone | Previous Method | SIKOPLING Platform | Impact Status |
| --- | ----------------------- | --------------- | ------------------ | ------------- |
| 01  | Document Submission     | Manual Paper    | Cloud Verification | High Priority |
| 02  | Agency Review Iteration | In-person Desk  | Realtime Pipeline  | Streamlined   |
| 03  | Citizen Consultation    | 14 Days SLA     | 2 - 3 Days SLA     | 80% Faster    |
