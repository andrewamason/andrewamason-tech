# andrewamason-tech

Personal website for Andrew Amason — [andrewamason.tech](https://andrewamason.tech).
An Astro rebuild of the old Hugo (hugo-coder) site, on the same stack as
`egcs-prod` / `hhpmg-prod` / `seaircraftpainting-prod`:

- **Astro 5**, fully static (`dist/`), clean extensionless URLs
- **Cloudflare Workers** serves the static assets, plus a tiny Worker
  (`src/worker.ts`) for the www → apex redirect and `noindex` on previews

## Develop

```bash
nvm use            # Node 22
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run preview    # serve dist/ locally
npx wrangler dev   # serve dist/ through the Worker (redirects, headers)
```

## Where things live

| What | Where |
|---|---|
| Name, tagline, employer, socials, email | `src/config.ts` (single source of truth) |
| Header menu | `src/data/nav.ts` |
| Work history (`/experience`) | `src/data/experience.ts` |
| Blog posts | `src/content/posts/*.md` (schema in `src/content.config.ts`) |
| Pages | `src/pages/` |
| Design tokens + base styles | `src/styles/global.css`, fonts in `src/styles/fonts.css` |
| JSON-LD (Person, WebSite, BlogPosting) | `src/lib/schema.ts` |

## Writing a post

Add `src/content/posts/<slug>.md` — it's published at `/posts/<slug>`:

```md
---
title: My new post
description: One line for the post list, RSS and search results.
date: 2026-12-14
# updated: 2027-01-02
tags: [Homelab]
# draft: true        # visible in `npm run dev` only
---
```

The RSS feed (`/index.xml`, the same URL as the Hugo site), the sitemap and
`/llms.txt` pick it up automatically.

## Deploy (Cloudflare Workers)

- **Connected to Git** (Workers → Create → Import a repository →
  `andrewamason-tech`): build command `npm run build`, deploy command
  `npx wrangler deploy`. Every push to `main` deploys.
- Other branches build as previews at
  `https://<branch>-andrewamason-tech.<account>.workers.dev` (needs
  **Builds for preview branches** on, deploy command `npx wrangler preview`).
  Preview hosts are tagged `noindex`.
- **Manual:** `npm run deploy`.
- `public/_headers` sets HSTS, a strict CSP (`script-src 'self'`) and caching.
  `public/_redirects` maps old Hugo URLs (`/about-us`, `/tags/*`, …).
- Logs: Workers → andrewamason-tech → Observability, or `npm run tail`.

See `PUNCH_LIST.md` for the cutover from GitHub Pages.
