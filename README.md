# Portfolio v2

Personal site of Nellai Abiram: developer, open source contributor, indie builder.

**Live:** [abiram08.dev](https://www.abiram08.dev)

## What's in it

- **Home**: intro, GitHub contribution graph, featured projects, experience timeline, open source work, tech stack.
- **Projects**: every project as a card (screenshot, status pill, stack), plus a case-study page per project at `/projects/[slug]`.
- **Open source**: repo tiles with merged PR counts and the latest merged PRs, pulled live from GitHub.
- **Command palette**: `Ctrl/⌘ + K`.
- **Pixel wolf**: a small hand-drawn wolf sleeps on the name, then wakes and follows the mouse (desktop only, off under reduced motion).
- **Share card**: generated Open Graph image for link previews.
- Dark and light themes.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Geist](https://vercel.com/font) fonts, [lucide](https://lucide.dev) icons, [next-themes](https://github.com/pacocoursey/next-themes)
- Animations are plain CSS (no animation library)
- Deployed on [Vercel](https://vercel.com)

## Run it locally

Needs Node 20+ and [pnpm](https://pnpm.io).

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                     # http://localhost:3000
```

| Command           | What it does              |
| ----------------- | ------------------------- |
| `pnpm dev`        | Dev server (Turbopack)    |
| `pnpm build`      | Production build          |
| `pnpm start`      | Serve the production build |
| `pnpm type-check` | TypeScript check          |
| `pnpm lint`       | ESLint                    |

## Environment variables

See `.env.example`.

| Variable                | Required | Used for                                         |
| ----------------------- | -------- | ------------------------------------------------ |
| `GITHUB_TOKEN`          | Recommended | Contribution graph, PRs, repo stars (server only) |
| `SPOTIFY_CLIENT_ID`     | No       | "Last played" on the home page                   |
| `SPOTIFY_CLIENT_SECRET` | No       | "                                                |
| `SPOTIFY_REFRESH_TOKEN` | No       | "                                                |

Without a GitHub token the site still builds: PRs fall back to `src/data/prs.ts` and the contribution graph shows a short "unavailable" note.

## Editing content

| What               | Where                         |
| ------------------ | ----------------------------- |
| Projects           | `src/data/projects.ts`        |
| Experience         | `src/data/experience.ts`      |
| Fallback PR list   | `src/data/prs.ts`             |
| Tech stack icons   | `src/data/stack.ts`           |
| Bio and intro      | `src/components/hero/HeroSection.tsx` |
| Design tokens      | `src/app/globals.css`         |

Project screenshots go in `public/images/projects/` and are referenced by `screenshot` in `projects.ts`.

## Share image

The link preview is `src/app/opengraph-image.tsx`. Its background (an off-white halftone-dot tree on the site's dark panel) is drawn by a script:

```bash
pip install pillow numpy
python scripts/og-scene.py   # writes public/images/og-scene.png
```

## Project structure

```
src/
  app/            routes: home, /projects, /projects/[slug], API, OG image
  components/     hero, nav, sections, ui
  data/           content (projects, experience, PRs, stack)
  lib/            GitHub + Spotify fetchers (server only)
public/images/    avatar, project screenshots, share art
scripts/          share image generator
```
