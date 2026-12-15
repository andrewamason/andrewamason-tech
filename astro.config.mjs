// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Keep in sync with SITE.url in src/config.ts
const SITE_URL = 'https://andrewamason.tech';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // Clean, extensionless URLs. The Hugo site used trailing slashes
  // (/about/, /posts/homelab-fun/); Cloudflare's asset handling 307s those to
  // the slash-less form, so old links and search results keep working.
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  vite: {
    // Emit every bundled <script> as an external /_astro/*.js file instead of
    // inlining small ones. The CSP is `script-src 'self'` (public/_headers) —
    // an inline <script> would be blocked, silently breaking the mobile menu.
    build: { assetsInlineLimit: 0 },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/404$/.test(page),
    }),
  ],
});
