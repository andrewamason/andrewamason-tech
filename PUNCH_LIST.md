# Punch list

## Content

- [ ] Homelab post (Mar 2025): refresh for what's changed since — Homarr vs
      Heimdall, authentik / Wazuh out of testing? — and set `updated:`.

## Cutover from GitHub Pages

- [x] Worker deployed; `andrewamason.tech` attached as a custom domain.
- [x] GitHub Pages turned off for this repo.
- [x] Résumé rolled in at `/resume`.
- [ ] Delete the old DNS records for `www` and `resume` (Cloudflare → DNS),
      then add both to `routes` in `wrangler.jsonc` and `npm run deploy`. The
      Worker already redirects `www.` → apex and `resume.` → `/resume`.
- [ ] Turn off GitHub Pages for the `resume` repo (and archive it).
- [ ] Update the homelab Technitium zone for `andrewamason.tech` (it still
      points the apex at GitHub Pages and `resume` at 172.24.3.12).
- [ ] Connect the repo for automatic deploys (Workers → andrewamason-tech →
      Settings → Build → Connect; build `npm run build`, deploy
      `npx wrangler deploy`).

## Optional

- [ ] Add the `claude.yml` / `claude-code-review.yml` workflows from the
      other sites (needs the `CLAUDE_CODE_OAUTH_TOKEN` repo secret, which this
      repo doesn't have yet).
- [ ] Turn on Cloudflare Web Analytics for the zone (the CSP already allows it).
