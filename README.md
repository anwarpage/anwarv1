# anwarz.dev

Website pribadi M. Kaspul Anwar untuk menampilkan resume, projects, blog, publications, dan halaman AI assistant.

Project ini dibangun dengan SvelteKit + TypeScript + Tailwind CSS, di-deploy ke Vercel, serta memiliki endpoint server untuk integrasi Groq API pada halaman "Ask My Assistant".

## Fitur Utama

- Landing page personal profile.
- Halaman Resume, Projects, Blog, dan Publications.
- Search + sort pada halaman Projects, Blog, dan Publications.
- Halaman "Ask My Assistant" dengan chat UI.
- API route server-side ke Groq (`/api/assistant`).
- Analytics dengan Vercel Analytics.
- UI responsif desktop dan mobile.

## Tech Stack

### Frontend

- Svelte 5
- SvelteKit 2
- TypeScript
- Tailwind CSS 4
- Lucide Svelte (icon)
- Fontsource (Inter, Manrope)

### Backend / Server

- SvelteKit server route (`src/routes/api/assistant/+server.ts`)
- Groq Chat Completions API (model: `llama-3.3-70b-versatile`)

### Database / Backend Service

- Supabase (PostgreSQL) sebagai backend service yang dipakai untuk kebutuhan data.
- Catatan: pada source code branch ini, integrasi query Supabase client belum terlihat langsung; README ini tetap menyiapkan environment variable Supabase agar konsisten untuk setup project Anda.

### Deployment dan Observability

- Vercel Adapter (`@sveltejs/adapter-vercel`)
- Vercel Analytics (`@vercel/analytics`)

### Tooling

- Vite 7
- ESLint 9
- Prettier 3
- `svelte-check`

## Struktur Project

```text
anwar.dev/
|- src/
|  |- lib/
|  |  |- data/site.ts                    # Data profil, stack, projects, writings, publications
|  |  |- server/assistant-context.ts     # System prompt/context assistant
|  |- routes/
|  |  |- +layout.svelte                  # Layout utama (header/footer/nav)
|  |  |- +page.svelte                    # Home
|  |  |- assistant/+page.svelte          # UI halaman chat assistant
|  |  |- api/assistant/+server.ts        # Endpoint server ke Groq API
|  |  |- blog/+page.svelte               # Halaman blog
|  |  |- projects/+page.svelte           # Halaman projects
|  |  |- publications/+page.svelte       # Halaman publications
|  |  |- resume/+page.svelte             # Halaman resume
|- static/
|  |- profile.jpg
|  |- favicon.svg
|- svelte.config.js                      # Adapter Vercel
|- vite.config.ts                        # Vite + Tailwind plugin + SvelteKit
|- tsconfig.json
|- eslint.config.js
|- .env.example
```

## Prasyarat

- Node.js `>= 20.19.0` (mengikuti requirement Vite 7).
- npm (disarankan versi terbaru).
- Akun Groq untuk API key.
- Akun Supabase untuk URL dan keys backend.

## Setup Environment

1. Clone repository:

```bash
git clone <url-repository-anda>
cd anwar.dev
```

2. Install dependency:

```bash
npm install
```

3. Buat file `.env` dari template:

```bash
cp .env.example .env
```

Jika di Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

4. Isi semua environment variable di `.env`:

```env
GROQ_API_KEY=your_groq_api_key

PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_DB_URL=postgresql://postgres:password@db.your-project-id.supabase.co:5432/postgres
```

## Penjelasan Environment Variable

- `GROQ_API_KEY`
  Dipakai oleh endpoint `POST /api/assistant` untuk request ke Groq API. Wajib jika fitur assistant ingin aktif.

- `PUBLIC_SUPABASE_URL`
  URL project Supabase. Prefix `PUBLIC_` membuat variabel tersedia di sisi client jika dibutuhkan.

- `PUBLIC_SUPABASE_ANON_KEY`
  Kunci anon/public Supabase untuk akses client-side dengan RLS.

- `SUPABASE_SERVICE_ROLE_KEY`
  Kunci server-side dengan privilege tinggi. Gunakan hanya di server route, jangan expose ke client.

- `SUPABASE_DB_URL`
  Connection string PostgreSQL Supabase, biasanya dipakai untuk migrasi/akses direct DB.

## Menjalankan Project

### Development

```bash
npm run dev
```

### Type check

```bash
npm run check
```

### Lint

```bash
npm run lint
```

### Format

```bash
npm run format
```

### Build production

```bash
npm run build
```

### Preview build

```bash
npm run preview
```

## Flow Halaman "My Assistant" (Groq)

1. User mengetik pesan di `/assistant`.
2. Frontend mengirim request ke `/api/assistant`.
3. Server route membaca `GROQ_API_KEY` dari env.
4. Server menyisipkan system context dari `src/lib/server/assistant-context.ts`.
5. Server memanggil endpoint Groq Chat Completions.
6. Response model dikirim kembali ke UI chat.

## Supabase di Project Ini

Supabase diposisikan sebagai backend utama (database PostgreSQL dan layanan backend lainnya). Untuk menjaga setup tetap rapi:

- Simpan seluruh key di `.env`, bukan hardcoded di source.
- Akses `SUPABASE_SERVICE_ROLE_KEY` hanya dari server route.
- Untuk akses client, gunakan `PUBLIC_SUPABASE_URL` + `PUBLIC_SUPABASE_ANON_KEY` dan aktifkan RLS di Supabase.

Jika Anda ingin, tahap berikutnya bisa menambahkan wrapper client Supabase (browser + server) agar koneksi Supabase langsung terdokumentasi di source code.

## Deployment ke Vercel

1. Push repository ke Git provider.
2. Import project di Vercel.
3. Tambahkan environment variables:
   - `GROQ_API_KEY`
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_DB_URL` (opsional sesuai kebutuhan)
4. Deploy.

Adapter Vercel sudah dikonfigurasi di `svelte.config.js`, jadi build target Vercel sudah siap.

## Lokasi Edit Konten Website

- Profil, nav, tech stack, list project/blog/publication:
  `src/lib/data/site.ts`
- Persona/rules assistant:
  `src/lib/server/assistant-context.ts`
- Layout global:
  `src/routes/+layout.svelte`

## Keamanan

- Jangan commit file `.env`.
- Gunakan `.env.example` untuk berbagi konfigurasi.
- Jika API key pernah terekspos, segera rotate key di dashboard provider (Groq/Supabase).
