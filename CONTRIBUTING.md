# Contributing Guide

Terima kasih sudah ingin berkontribusi ke `anwarz.dev`.
Dokumen ini menjelaskan cara setup, standar kontribusi, dan alur pull request.

## Table of Contents

- [Project Scope](#project-scope)
- [Development Setup](#development-setup)
- [Branching Strategy](#branching-strategy)
- [Coding Standards](#coding-standards)
- [Commit Message Style](#commit-message-style)
- [Pull Request Checklist](#pull-request-checklist)
- [Testing and Quality Gates](#testing-and-quality-gates)
- [Security and Secrets](#security-and-secrets)
- [Good First Contributions](#good-first-contributions)

## Project Scope

Kontribusi yang diterima:

- Perbaikan bug UI/UX.
- Perbaikan aksesibilitas dan responsivitas.
- Peningkatan performa frontend.
- Peningkatan struktur data konten (`src/lib/content/home.ts`, `src/lib/content/resume.ts`, dll).
- Peningkatan endpoint assistant (`src/routes/api/assistant/+server.ts`).
- Integrasi backend Supabase (server/client) yang aman.
- Perbaikan dokumentasi (`README.md`, `CONTRIBUTING.md`, dll).

## Development Setup

### 1) Fork dan clone

```bash
git clone <your-fork-url>
cd anwar.dev
```

### 2) Install dependency

```bash
npm install
```

### 3) Setup environment

```bash
cp .env.example .env
```

PowerShell:

```powershell
Copy-Item .env.example .env
```

Isi minimal:

```env
GROQ_API_KEY=your_groq_api_key

# Optional (recommended for production distributed rate limit)
KV_REST_API_URL=your_kv_rest_api_url
KV_REST_API_TOKEN=your_kv_rest_api_token
```

Jika mengerjakan fitur Supabase, isi juga variable Supabase pada `.env`.

### 4) Jalankan project

```bash
npm run dev
```

## Branching Strategy

Jangan commit langsung ke branch utama.

Gunakan branch deskriptif:

- `feat/add-supabase-server-client`
- `fix/assistant-error-handling`
- `docs/improve-readme-contributing`
- `refactor/simplify-blog-filter`

## Coding Standards

- Gunakan TypeScript dengan strict mode.
- Ikuti pola SvelteKit yang sudah ada.
- Jaga perubahan tetap kecil, fokus, dan mudah direview.
- Gunakan nama variabel/fungsi yang jelas.
- Hindari hardcoded secrets, token, dan credentials.
- Untuk styling, gunakan utility Tailwind yang konsisten dengan style project.

## Commit Message Style

Disarankan format Conventional Commits:

- `feat: add supabase server helper`
- `fix: handle empty assistant response`
- `docs: improve setup section in readme`
- `refactor: simplify search filtering logic`

## Pull Request Checklist

Sebelum submit PR, pastikan:

- [ ] Branch sudah up to date dengan branch utama.
- [ ] Perubahan fokus pada satu topik.
- [ ] `npm run check` lolos.
- [ ] `npm run lint` lolos.
- [ ] `npm run build` berhasil.
- [ ] Dokumentasi diperbarui jika ada perubahan behavior/setup.
- [ ] Tidak ada secret/API key di code, commit, atau screenshot.
- [ ] PR description menjelaskan:
  - tujuan perubahan,
  - pendekatan teknis,
  - dampak ke fitur yang sudah ada,
  - cara testing manual.

## Testing and Quality Gates

Jalankan command berikut sebelum push:

```bash
npm run check
npm run lint
npm run build
```

Jika ada perubahan UI signifikan, sertakan screenshot sebelum/sesudah di PR.

## Security and Secrets

- Jangan pernah commit `.env`.
- Jangan expose `SUPABASE_SERVICE_ROLE_KEY` ke client.
- Gunakan key public (`PUBLIC_*`) hanya untuk konteks yang aman.
- Jika key terlanjur terekspos, segera rotate key di provider (Groq/Supabase).

## Good First Contributions

Contoh kontribusi yang cocok untuk first-time contributors:

- Perbaikan typo atau copy di halaman website.
- Perbaikan responsive spacing/layout.
- Menambah empty state yang lebih baik.
- Menambah validasi input dan error states di halaman assistant.
- Menambah dokumentasi untuk setup/deployment.

Terima kasih sudah berkontribusi.
