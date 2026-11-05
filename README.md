# anwar.page

Personal website for M. Kaspul Anwar, built with Next.js App Router and React.

## Features

- Responsive portfolio home with a scroll-driven, grain-textured gradient hero.
- About, projects, writing, and contact pages.
- File-based Markdown content: full pages for projects, metadata cards for blog posts.
- Search and filtering without a backend.
- Static generation for project detail pages; blog cards link out to Medium.
- Per-page metadata, structured data, sitemap, and robots metadata.
- Vercel Analytics and Speed Insights.
- Security headers (CSP, HSTS, and more) applied to every route.

## Technology

| Layer      | Technology                                          |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 16 App Router                               |
| UI         | React 19 + TypeScript                               |
| Styling    | Tailwind CSS 4 + CSS Modules + global design system |
| Icons      | Lucide React + local brand icons                    |
| Content    | Markdown rendered and sanitized at build time       |
| Testing    | Node built-in test runner (`node --test`)           |
| Deployment | Vercel                                              |

## Project structure

```text
src/
  app/                  Next.js routes, metadata, and global styles
  components/
    ui/                 Reusable primitives (icons, duck avatar, markdown renderer)
    layout/             App shell: header, footer, loader, page transitions, scroll reveal
    home/               Home page sections & co-located CSS modules
    about/              About page components & co-located CSS modules
    projects/           Projects browser, carousel, contributors & co-located CSS modules
  content/              All site copy and Markdown content — the single content home
    projects/           Pure Markdown (.md) project case studies
    blog/               Pure Markdown (.md) blog metadata entries
  hooks/                Client hooks
  lib/                  Content loaders, local font config, markdown pipeline, and utilities
  styles/               Global design system (base.css) & shared route CSS modules
public/                 Static assets (hero, profile, projects, logos, documents, favicon)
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
npm run test
npm run build
npm audit
```

## Content management

All copy lives in `src/content/`:

| What                                            | Where                                               |
| ----------------------------------------------- | --------------------------------------------------- |
| Navigation, profile, social links               | `src/content/site.ts`                               |
| SEO defaults + JSON-LD structured data          | `src/content/seo.ts`                                |
| Home copy, tech stack, hero avatars             | `src/content/home.ts`                               |
| About/resume (expertise, education, experience) | `src/content/about.ts`                              |
| Contact copy and channels                       | `src/content/contact.ts`                            |
| Footer copy                                     | `src/content/footer.ts`                             |
| 404, error, and loading-screen copy             | `src/content/not-found.ts`, `error.ts`, `loader.ts` |
| Projects page copy + UI labels                  | `src/content/projects.ts`                           |
| Blog page copy + UI labels                      | `src/content/blog.ts`                               |

The footer version string is read from `package.json` at build time.

### Adding a project

Drop one Markdown file into `src/content/projects/`. The filename becomes the URL slug, and the listing, detail page, and sitemap are generated at build time.

```markdown
---
title: My Project
description: One-line summary shown on cards.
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

| Key           | Type    | Notes                                  |
| ------------- | ------- | -------------------------------------- |
| `title`       | string  | Falls back to the filename             |
| `description` | string  | Falls back to the first body paragraph |
| `date`        | string  | `YYYY-MM-DD`                           |
| `category`    | string  |                                        |
| `tags`        | list    | Comma-separated                        |
| `projectType` | string  |                                        |
| `team`        | list    | Comma-separated                        |
| `image`       | string  | Path inside `public/`                  |
| `liveUrl`     | string  | Optional external demo URL             |
| `githubUrl`   | string  | Optional                               |
| `techStack`   | list    | Comma-separated                        |
| `institution` | list    | Comma-separated affiliated institution |
| `featured`    | boolean | Featured first on the projects page    |

### Adding a blog post

Drop one Markdown file into `src/content/blog/`. The file holds the post metadata, and the blog card links straight to the article on Medium — there is no local detail page for posts.

```markdown
---
title: My Post
description: One-line summary shown on cards.
date: 2026-09-22
category: Machine Learning
mediumUrl: https://medium.com/@mkaspulanwar/my-post-xxxx
---
```

| Key           | Type   | Notes                                                            |
| ------------- | ------ | ---------------------------------------------------------------- |
| `title`       | string | Falls back to the filename                                       |
| `description` | string | Falls back to the first body paragraph                           |
| `date`        | string | `YYYY-MM-DD`; optional — the post simply shows no date until set |
| `category`    | string |                                                                  |
| `mediumUrl`   | string | Target of the card link                                          |

Project detail routes are generated from their Markdown filenames/frontmatter during the production build.

## Deployment

Import the repository into Vercel. Next.js is detected automatically, so no custom adapter or build command is required.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines.
