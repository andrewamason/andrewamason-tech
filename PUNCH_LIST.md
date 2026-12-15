# Punch list

## Content

- [x] Blog retired (Dec 2026): `/posts*` and the `/index.xml` feed 301 to the
      home page. The last post is in git history if it's ever wanted back.

## Cutover from GitHub Pages

- [x] Worker deployed; `andrewamason.tech` attached as a custom domain.
- [x] GitHub Pages turned off for this repo.
- [x] Résumé rolled in at `/resume`.
- [x] `www` and `resume` attached as custom domains; the Worker 301s
      `www.` → apex and `resume.` → `/resume`.
- [x] `resume` repo archived.
- [x] Homelab Technitium zone updated (apex → Cloudflare, `www`/`resume` →
      CNAME to the apex) with `scripts/technitium-cutover.sh`; rerun it if
      Cloudflare's apex addresses change.
- [x] Repo connected to Workers Builds: pushes to `main` deploy.

## Optional

- [ ] Add the `claude.yml` / `claude-code-review.yml` workflows from the
      other sites (needs the `CLAUDE_CODE_OAUTH_TOKEN` repo secret, which this
      repo doesn't have yet).
- [ ] Turn on Cloudflare Web Analytics: dashboard → Analytics & Logs → Web
      Analytics → add `andrewamason.tech` with automatic setup. No code change
      needed; the CSP already allows its beacon.
