/**
 * Front-of-site Worker. The site is static (dist/, served by the ASSETS
 * binding); this only exists to:
 *   - 301 www.andrewamason.tech -> andrewamason.tech (the canonical host,
 *     as on the old GitHub Pages site)
 *   - 301 resume.andrewamason.tech (the old Jekyll résumé site) -> /resume
 *   - tag every non-production host (*.workers.dev previews) noindex
 */

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  /** 'preview' on branch preview builds (wrangler.jsonc `previews.vars`) */
  ENVIRONMENT?: string;
}

const PROD_HOST = 'andrewamason.tech';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === `www.${PROD_HOST}`) {
      url.hostname = PROD_HOST;
      return Response.redirect(url.toString(), 301);
    }

    if (url.hostname === `resume.${PROD_HOST}`) {
      return Response.redirect(`https://${PROD_HOST}/resume`, 301);
    }

    const res = await env.ASSETS.fetch(request);

    if (url.hostname !== PROD_HOST) {
      const tagged = new Response(res.body, res);
      tagged.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return tagged;
    }
    return res;
  },
};
