# anwar.page

Personal website for M. Kaspul Anwar, built with Next.js App Router and React.

## Features

- Responsive portfolio home with a scroll-driven, grain-textured gradient hero.
- Resume, projects, writing, and contact pages.
- File-based Markdown content for projects and blog posts.
- Search and filtering without a backend.
- Static generation for project and blog detail pages.
- Per-page metadata, structured data, sitemap, and robots metadata.
- Vercel Analytics and Speed Insights.

## Technology

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI | React 19 + TypeScript |
| Styling | Tailwind CSS 4 + global design system |
| Icons | Lucide React + local brand icons |
| Content | Markdown rendered and sanitized at build time |
| Deployment | Vercel |

## Project structure

```text
app/                    Next.js routes, metadata, and global styles
components/             Shared server and client React components
public/                 Images, icons, documents, and favicon files
src/lib/config/         Shared profile and SEO configuration
src/lib/content/        Portfolio copy and Markdown content
src/lib/server/         Server-only content loading and Markdown rendering
```

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The project currently runs without required environment variables. Use `.env.example` as the template when adding an external service.

## Quality checks

```bash
npm run check
npm run lint
npm run build
npm audit
```

## Content management

- Home content: `src/lib/content/home.ts`
- Resume content: `src/lib/content/resume/`
- Projects: `src/lib/content/projects/*.md`
- Blog posts: `src/lib/content/blog/*.md`
- Navigation and profile: `src/lib/config/site.ts`
- SEO defaults: `src/lib/config/seo.ts`

Project and blog detail routes are generated from their Markdown filenames/frontmatter during the production build.

## Deployment

Import the repository into Vercel. Next.js is detected automatically, so no custom adapter or build command is required.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.
