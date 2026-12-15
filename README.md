# andrewamason-tech

Personal website for Andrew Amason — [andrewamason.tech](https://andrewamason.tech).
An Astro rebuild of the old Hugo (hugo-coder) site, on the same stack as
`egcs-prod` / `hhpmg-prod` / `seaircraftpainting-prod`:

- **Astro 5**, fully static (`dist/`), clean extensionless URLs
- **Cloudflare Workers** serves the static assets, plus a tiny Worker
  (`src/worker.ts`) for the www → apex and resume.* → `/resume` redirects
  and `noindex` on previews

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
| Name, title, tagline, focus areas, socials | `src/config.ts` (single source of truth) |
| Header menu | `src/data/nav.ts` |
| Résumé (`/resume`) | `src/data/resume.ts` (ported from the old Jekyll résumé site) |
| Pages | `src/pages/` |
| Design tokens + base styles | `src/styles/global.css`, fonts in `src/styles/fonts.css` |
| JSON-LD (Person, WebSite) | `src/lib/schema.ts` |

## Share card and résumé PDF

`public/images/og-card.png` (the link-preview image) and
`public/andrew-amason-resume.pdf` are rendered with local Chrome and
committed. After changing the résumé, your title or the photo, run:

```sh
npm run assets
```

and commit both files. The card's layout is `scripts/og-card.html`.

## Deploy (Cloudflare Workers)

- Worker `andrewamason-tech` in the **Amason Accounts** Cloudflare account
  (`account_id` in `wrangler.jsonc`), on the custom domain
  `andrewamason.tech`; also https://andrewamason-tech.andrew-amason.workers.dev.
- **Connected to Git** (Workers Builds — Workers → andrewamason-tech →
  Settings → Build): every push to `main` builds and deploys. Builds show as
  checks on the commit in GitHub.
- Other branches build as previews at
  `https://<branch>-andrewamason-tech.<account>.workers.dev` (needs
  **Builds for preview branches** on, deploy command `npx wrangler preview`).
  Preview hosts are tagged `noindex`.
- **Manual:** `npm run deploy`.
- `public/_headers` sets HSTS, a strict CSP (`script-src 'self'`) and caching.
  `public/_redirects` maps old Hugo URLs (`/about-us`, `/contact`, `/tags/*`, …).
- Logs: Workers → andrewamason-tech → Observability, or `npm run tail`.

See `PUNCH_LIST.md` for the cutover history.
