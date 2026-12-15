# Punch list

## Content

- [ ] Homelab post (Mar 2025): refresh for what's changed since — Homarr vs
      Heimdall, authentik / Wazuh out of testing? — and set `updated:`.

## Cutover from GitHub Pages

- [x] Worker deployed; `andrewamason.tech` attached as a custom domain.
- [x] GitHub Pages turned off for this repo.
- [x] Résumé rolled in at `/resume`.
- [x] `www` and `resume` attached as custom domains; the Worker 301s
      `www.` → apex and `resume.` → `/resume`.
- [ ] Archive the `resume` repo. (GitHub's API refuses to turn its Pages off,
      but nothing points at it any more.)
- [x] Homelab Technitium zone updated (apex → Cloudflare, `www`/`resume` →
      CNAME to the apex) with `scripts/technitium-cutover.sh`; rerun it if
      Cloudflare's apex addresses change.
- [ ] Connect the repo for automatic deploys (Workers → andrewamason-tech →
      Settings → Build → Connect; build `npm run build`, deploy
      `npx wrangler deploy`).

## Optional

- [ ] Add the `claude.yml` / `claude-code-review.yml` workflows from the
      other sites (needs the `CLAUDE_CODE_OAUTH_TOKEN` repo secret, which this
      repo doesn't have yet).
- [ ] Turn on Cloudflare Web Analytics for the zone (the CSP already allows it).
