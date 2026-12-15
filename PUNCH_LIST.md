# Punch list

## Content to fill in

- [ ] `src/data/experience.ts` — team size: "Manage a team of **[X]** engineers".
- [ ] `src/data/experience.ts` — CareCentrix title: "**[Most Recent CareCentrix Title]**".
      (`/llms.txt` skips roles whose title is still a `[placeholder]`.)
- [ ] `src/config.ts` — tagline/job title now reads **IT Infrastructure Manager**;
      the old site said **Sr Manager - IT Infrastructure**. Confirm which is right.
- [ ] Decide whether Projects / Contact go in the menu (`src/data/nav.ts`) —
      they were hidden on the Hugo site too.
- [ ] Homelab post (Mar 2025): refresh for what's changed since — Homarr vs
      Heimdall, authentik / Wazuh out of testing? — and set `updated:`.

## Cutover from GitHub Pages

1. Cloudflare → Workers & Pages → Create → Import a repository →
   `andrewamason-tech`. Build `npm run build`, deploy `npx wrangler deploy`.
2. Check the `*.workers.dev` URL (it's `noindex` until it's on the real host).
3. Worker → Settings → Domains & Routes → add **andrewamason.tech** and
   **www.andrewamason.tech** as custom domains. (The zone must be on
   Cloudflare; this replaces the GitHub Pages A/CNAME records.)
4. GitHub → repo Settings → Pages → remove the custom domain and turn Pages
   off. The Hugo deploy workflow is already deleted on this branch.
5. Spot-check: `/`, `/about/` → `/about`, `/posts/homelab-fun/`, `/index.xml`,
   `www.` → apex, and the response headers.

## Optional

- [ ] Add the `claude.yml` / `claude-code-review.yml` workflows from the
      other sites (needs the `CLAUDE_CODE_OAUTH_TOKEN` repo secret, which this
      repo doesn't have yet).
- [ ] Turn on Cloudflare Web Analytics for the zone (the CSP already allows it).
