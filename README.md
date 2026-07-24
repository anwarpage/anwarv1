<p align="center">
  <img src="./static/logos/logo.png" alt="Anwar" width="420" />
</p>
<h1 align="center">anwarz.dev</h1>
<p align="center">
  Personal website + AI assistant for M. Kaspul Anwar, built with SvelteKit, Groq, and Supabase-ready backend architecture.
</p>

<p align="center">
  <img alt="SvelteKit" src="https://img.shields.io/badge/SvelteKit-2-FF3E00?logo=svelte&logoColor=white" />
  <img alt="Svelte" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white" />
</p>

## Table of Contents

- [Overview](#overview)
- [Core Features](#core-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Assistant API (Groq)](#assistant-api-groq)
- [Supabase Backend Notes](#supabase-backend-notes)
- [Deployment (Vercel)](#deployment-vercel)
- [Contributing](#contributing)
- [Content Management](#content-management)
- [Troubleshooting](#troubleshooting)
- [Security Notes](#security-notes)

## Overview

`anwarz.dev` adalah project website pribadi dengan fokus pada:

- personal branding dan portfolio profesional,
- dokumentasi karya (projects, blog, publications),
- halaman assistant interaktif berbasis LLM.

Secara implementasi, website ini menggunakan SvelteKit sebagai full-stack framework dengan endpoint server untuk request ke Groq API.

## Core Features

- Home page untuk profil dan highlight.
- Resume page dengan informasi personal, skill, education, dan links.
- Projects page dengan fitur search + sort.
- Blog page dengan fitur search + sort.
- Publications page dengan fitur search + sort.
- Assistant page (`/assistant`) dengan chat UI.
- Server API route (`/api/assistant`) untuk integrasi Groq.
- Analytics terpasang via Vercel Analytics.

## Tech Stack

| Layer           | Technology                           |
| --------------- | ------------------------------------ |
| Framework       | SvelteKit 2                          |
| UI              | Svelte 5                             |
| Language        | TypeScript                           |
| Styling         | Tailwind CSS 4                       |
| Icons           | Lucide Svelte                        |
| Fonts           | Fontsource (Inter, Manrope)          |
| AI Provider     | Groq Chat Completions API            |
| Backend Service | Supabase (PostgreSQL)                |
| Deployment      | Vercel + `@sveltejs/adapter-vercel`  |
| Tooling         | Vite, ESLint, Prettier, svelte-check |

## Architecture

```mermaid
flowchart LR
  U["User Browser"] --> W["SvelteKit Pages"]
  U --> A["POST /api/assistant"]
  A --> G["Groq API"]
  W -. "page content" .-> D["src/lib/content/home.ts"]
  W -. "global site config" .-> C["src/lib/config/site.ts"]
  W -. "backend data layer (planned/active by env)" .-> S["Supabase"]
  A -. "server-side data enrichment (optional)" .-> S
```

## Project Structure

```text
anwar.dev/
|- src/
|  |- lib/
|  |  |- content/home.ts
|  |  |- content/resume.ts
|  |  |- content/blog/page.ts
|  |  |- content/projects/page.ts
|  |  |- content/publications/page.ts
|  |  |- config/site.ts
|  |  |- config/sort-options.ts
|  |  |- components/listing/
|  |  |- server/assistant-context.ts
|  |- routes/
|  |  |- +layout.svelte
|  |  |- +page.svelte
|  |  |- assistant/+page.svelte
|  |  |- api/assistant/+server.ts
|  |  |- blog/+page.svelte
|  |  |- projects/+page.svelte
|  |  |- publications/+page.svelte
|  |  |- resume/+page.svelte
|- static/
|  |- favicon.svg
|  |- documents/
|  |  |- profile.jpg
|  |  |- profile-closeup.jpg
|  |  |- resume.pdf
|- .env.example
|- svelte.config.js
|- vite.config.ts
|- tsconfig.json
|- eslint.config.js
```

## Quick Start

### 1) Clone repository

```bash
git clone <url-repository-anda>
cd anwar.dev
```

### 2) Install dependencies

```bash
npm install
```

### 3) Setup environment variables

Linux/macOS:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 4) Run development server

```bash
npm run dev
```

Open: `http://localhost:5173`

## Environment Variables

Gunakan template dari [`.env.example`](./.env.example).

| Variable                    | Required       | Scope         | Description                                                      |
| --------------------------- | -------------- | ------------- | ---------------------------------------------------------------- |
| `GROQ_API_KEY`              | Yes            | Server        | API key untuk request Groq di `/api/assistant`.                  |
| `PUBLIC_SUPABASE_URL`       | Yes\*          | Client/Server | URL project Supabase.                                            |
| `PUBLIC_SUPABASE_ANON_KEY`  | Yes\*          | Client/Server | Anon key Supabase untuk akses dengan RLS.                        |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional\*\*   | Server        | Key privileged untuk operasi server-only.                        |
| `SUPABASE_DB_URL`           | Optional       | Server/Tools  | PostgreSQL connection string (migrasi/ops tooling).              |
| `GITHUB_TOKEN`              | Recommended    | Server        | Token GitHub untuk menghindari limit anonim pada statistik.      |
| `KV_REST_API_URL`           | Optional\*\*\* | Server        | URL REST endpoint untuk shared rate limit (Vercel KV/Upstash).   |
| `KV_REST_API_TOKEN`         | Optional\*\*\* | Server        | Token REST untuk rate limit dan cache statistik GitHub terakhir. |

`*` Wajib saat fitur Supabase diaktifkan di source.

`**` Jangan pernah expose ke client.

`***` Direkomendasikan untuk production agar rate limit konsisten di multi-instance serverless.

Contoh:

```env
GROQ_API_KEY=your_groq_api_key
GITHUB_TOKEN=your_github_token

PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_DB_URL=postgresql://postgres:password@db.your-project-id.supabase.co:5432/postgres

KV_REST_API_URL=your_kv_rest_api_url
KV_REST_API_TOKEN=your_kv_rest_api_token
```

## Available Scripts

| Command               | Description                           |
| --------------------- | ------------------------------------- |
| `npm run dev`         | Menjalankan local development server. |
| `npm run build`       | Build production bundle.              |
| `npm run preview`     | Menjalankan preview dari hasil build. |
| `npm run check`       | Type check via `svelte-check`.        |
| `npm run check:watch` | Type check mode watch.                |
| `npm run lint`        | Jalankan Prettier check + ESLint.     |
| `npm run format`      | Format code dengan Prettier.          |

## Assistant API (Groq)

Implementasi saat ini:

- Endpoint: `POST /api/assistant`
- File: `src/routes/api/assistant/+server.ts`
- Model: `llama-3.3-70b-versatile`
- System context: `src/lib/server/assistant-context.ts`

Alur request:

1. Frontend `/assistant` kirim array `messages`.
2. Server route membaca `GROQ_API_KEY`.
3. Server route menambahkan system message (`assistantContext`).
4. Server route request ke `https://api.groq.com/openai/v1/chat/completions`.
5. Response `reply` dikirim balik ke UI.

## Supabase Backend Notes

Project ini menyiapkan Supabase sebagai backend service utama melalui environment variables.

Status source code saat ini:

- Konfigurasi env Supabase sudah disiapkan.
- Integrasi query/client Supabase belum terlihat langsung pada branch ini.

Rekomendasi langkah berikutnya:

1. Tambah `src/lib/supabase/client.ts` untuk browser client.
2. Tambah `src/lib/supabase/server.ts` untuk server-side client.
3. Pindahkan data statis tertentu ke tabel Supabase sesuai kebutuhan.

## Deployment (Vercel)

Project ini sudah menggunakan adapter Vercel di `svelte.config.js`.

Langkah deploy:

1. Push repository ke GitHub/GitLab/Bitbucket.
2. Import project ke Vercel.
3. Isi environment variables yang sama seperti `.env`.
4. Deploy.

## Contributing

Panduan kontribusi tersedia di [CONTRIBUTING.md](./CONTRIBUTING.md).

## Content Management

Untuk update konten website:

- Home page content:
  `src/lib/content/home.ts`
- Resume content:
  `src/lib/content/resume.ts`
- Blog page copy:
  `src/lib/content/blog/page.ts`
- Projects page copy:
  `src/lib/content/projects/page.ts`
- Publications page copy:
  `src/lib/content/publications/page.ts`
- Global nav/profile config:
  `src/lib/config/site.ts`
- Persona/rules assistant:
  `src/lib/server/assistant-context.ts`
- Global layout:
  `src/routes/+layout.svelte`

## Troubleshooting

`Missing GROQ_API_KEY`

- Pastikan `.env` terisi `GROQ_API_KEY`.
- Restart dev server setelah ubah env.

Assistant error response dari Groq

- Cek API key masih aktif.
- Cek quota atau rate limit Groq account.

Static asset tidak muncul

- Pastikan file ada di folder `static/`.
- Akses dengan root path, contoh: `/documents/profile.jpg`.

## Security Notes

- Jangan commit file `.env`.
- Simpan `SUPABASE_SERVICE_ROLE_KEY` hanya di server environment.
- Rotate key jika pernah terekspos.
