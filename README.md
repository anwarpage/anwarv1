<p align="center">
  <img src="./static/logos/logo.png" alt="Anwar" width="420" />
</p>
<h1 align="center">anwar.page</h1>
<p align="center">
  Personal website for M. Kaspul Anwar, built with SvelteKit.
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
- [Deployment (Vercel)](#deployment-vercel)
- [Contributing](#contributing)
- [Content Management](#content-management)
- [Troubleshooting](#troubleshooting)
- [Security Notes](#security-notes)

## Overview

`anwar.page` adalah project website pribadi dengan fokus pada:

- personal branding dan portfolio profesional,
- dokumentasi karya (projects dan blog),

Secara implementasi, website ini menggunakan SvelteKit sebagai full-stack framework.

## Core Features

- Home page untuk profil dan highlight.
- Resume page dengan informasi personal, skill, education, dan links.
- Projects page dengan fitur search + sort.
- Blog page dengan fitur search + sort.
- Contact page untuk komunikasi profesional.
- Analytics terpasang via Vercel Analytics.

## Tech Stack

| Layer      | Technology                           |
| ---------- | ------------------------------------ |
| Framework  | SvelteKit 2                          |
| UI         | Svelte 5                             |
| Language   | TypeScript                           |
| Styling    | Tailwind CSS 4                       |
| Icons      | Lucide Svelte                        |
| Fonts      | Fontsource (Inter, Manrope)          |
| Deployment | Vercel + `@sveltejs/adapter-vercel`  |
| Tooling    | Vite, ESLint, Prettier, svelte-check |

## Architecture

```mermaid
flowchart LR
  U["User Browser"] --> W["SvelteKit Pages"]
  W -. "page content" .-> D["src/lib/content/home.ts"]
  W -. "global site config" .-> C["src/lib/config/site.ts"]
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
|  |  |- config/site.ts
|  |  |- config/sort-options.ts
|  |  |- components/listing/
|  |- routes/
|  |  |- +layout.svelte
|  |  |- +page.svelte
|  |  |- blog/+page.svelte
|  |  |- contact/+page.svelte
|  |  |- projects/+page.svelte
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

Saat ini project tidak memerlukan environment variables untuk berjalan. Tambahkan variabel ke `.env` hanya ketika mengintegrasikan layanan eksternal.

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
- Global nav/profile config:
  `src/lib/config/site.ts`
- Global layout:
  `src/routes/+layout.svelte`

## Troubleshooting

Static asset tidak muncul

- Pastikan file ada di folder `static/`.
- Akses dengan root path, contoh: `/documents/profile.jpg`.

## Security Notes

- Jangan commit file `.env`.
- Rotate key jika pernah terekspos.
