/**
 * Edge entry for www.evchandigarh.in on Cloudflare Workers.
 *
 * Everything is a static asset from dist/, except the admin panel, which
 * still runs as its own app. /admin, /admin/* and /_admin-astro/* are proxied
 * to ADMIN_ORIGIN — the same paths the old vercel.json rewrote — so the admin
 * keeps working on the main domain (its session cookie stays first-party).
 */
const ADMIN_PATH = /^\/(admin(\/|$)|_admin-astro\/)/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (ADMIN_PATH.test(url.pathname)) {
      const target = new URL(url.pathname + url.search, env.ADMIN_ORIGIN);
      const upstream = new Request(target, request);
      const res = await fetch(upstream, { redirect: 'manual' });
      // The admin panel (and its preview links) must never be indexed.
      const out = new Response(res.body, res);
      out.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
      return out;
    }
    return env.ASSETS.fetch(request);
  },
};
