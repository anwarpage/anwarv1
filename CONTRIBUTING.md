# Contributing Guide

Terima kasih sudah ingin berkontribusi ke `anwar.page`.
Dokumen ini menjelaskan cara setup, standar kontribusi, dan alur pull request.

## Table of Contents

- [Project Scope](#project-scope)
- [Development Setup](#development-setup)
- [Branching Strategy](#branching-strategy)
- [Coding Standards](#coding-standards)
- [Commit Message Style](#commit-message-style)
- [Menambah Konten](#menambah-konten)
- [Pull Request Checklist](#pull-request-checklist)
- [Testing and Quality Gates](#testing-and-quality-gates)
- [Security and Secrets](#security-and-secrets)
- [Good First Contributions](#good-first-contributions)

## Project Scope

Kontribusi yang diterima:

- Perbaikan bug UI/UX.
- Perbaikan aksesibilitas dan responsivitas.
- Peningkatan performa frontend.
- Peningkatan struktur data konten (`src/content/home.ts`, `src/content/about.ts`, dll).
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

### 4) Jalankan project

```bash
npm run dev
```

## Branching Strategy

Jangan commit langsung ke branch utama.

Gunakan branch deskriptif:

- `feat/add-new-feature`
- `fix/mobile-navigation`
- `docs/improve-readme-contributing`
- `refactor/simplify-blog-filter`

## Coding Standards

- Gunakan TypeScript dengan strict mode.
- Ikuti pola Next.js App Router; gunakan Server Components sebagai default dan Client Components hanya saat membutuhkan state, event handler, atau browser API.
- Jaga perubahan tetap kecil, fokus, dan mudah direview.
- Gunakan nama variabel/fungsi yang jelas.
- Hindari hardcoded secrets, token, dan credentials.
- Seluruh teks/copy UI ada di `src/content/` — jangan menulis string copy langsung di JSX.
- Komponen dikelompokkan berdasarkan domain: primitif di `src/components/ui/`, app shell di `layout/`, dan komponen fitur di `home/`, `about/`, serta `projects/`.
- Shared CSS Modules berada di `src/styles/` bersama `base.css`, sementara CSS spesifik komponen diletakkan berdampingan (co-located) dengan komponennya.
- Loader konten yang menyentuh filesystem wajib `import 'server-only'`.
- Untuk styling, gunakan CSS Modules atau utility Tailwind yang konsisten dengan style project.

## Commit Message Style

Disarankan format Conventional Commits:

- `feat: add analytics tracking`
- `fix: improve mobile navigation`
- `docs: improve setup section in readme`
- `refactor: simplify search filtering logic`

## Menambah Konten

Semua konten ada di `src/content/`. Menambah project cukup dengan **satu file Markdown** — route, listing, dan sitemap dibuat otomatis saat build. Blog post juga satu file Markdown (metadata), dan kartunya menautkan langsung ke Medium.

**Project** → `src/content/projects/nama-project.md` (nama file = slug URL):

```markdown
---
title: My Project
description: Ringkasan satu baris untuk kartu.
date: 2026-09-22
category: Machine Learning
tags: Computer Vision, YOLOv8
projectType: Personal
team: M. Kaspul Anwar
image: /projects/my-project.avif
liveUrl: https://my-project.vercel.app/
githubUrl: https://github.com/mkaspulanwar/my-project
techStack: Python, PyTorch, FastAPI
featured: true
---

# body markdown
```

**Blog post** → `src/content/blog/nama-post.md` (file metadata; kartu di `/blog` dan home menautkan langsung ke `mediumUrl`, tanpa halaman detail lokal):

```markdown
---
title: My Post
description: Ringkasan satu baris untuk kartu.
date: 2026-09-22
category: Machine Learning
mediumUrl: https://medium.com/@mkaspulanwar/my-post-xxxx
---
```

Frontmatter menggunakan **key kanonik** (tanpa alias) — daftar lengkap key dan tipe ada di README bagian "Content management".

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

- Jangan pernah commit `.env` — semua file `.env*` sudah di-gitignore kecuali `.env.example` (template tanpa nilai).
- Gunakan key public (`PUBLIC_*`) hanya untuk konteks yang aman.
- Jika key terlanjur terekspos, segera rotate key di provider terkait.
- Markdown eksternal dirender melalui pipeline sanitize-html (`src/lib/markdown.ts`) — jangan bypass dengan `dangerouslySetInnerHTML` langsung.

## Good First Contributions

Contoh kontribusi yang cocok untuk first-time contributors:

- Perbaikan typo atau copy di halaman website.
- Perbaikan responsive spacing/layout.
- Menambah empty state yang lebih baik.
- Meningkatkan aksesibilitas navigasi mobile.
- Menambah dokumentasi untuk setup/deployment.

Terima kasih sudah berkontribusi.
