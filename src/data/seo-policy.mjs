/**
 * Indexing policy for the AdSense quality clean-up (Dec 2026).
 * Single source of truth, imported by the blog loader, BaseLayout and the
 * sitemap filter in astro.config.mjs. Redirects for everything in
 * RETIRED_BLOG live in public/_redirects.
 */

// Blog slugs (EN + HI) that are no longer built. The rows stay in Neon
// untouched; the site simply skips them. Each one is 301'd in _redirects.
export const RETIRED_BLOG = new Set([
  '7-everyday-benefits-of-electric-vehicles',              // removed → /guides/pehla-electric-scooter-guide/
  'are-electric-scooters-a-better-choice-for-women-in-tricity', // removed → /guides/scooter-for-seniors-homemakers/
  'electric-scooter-bms-explained',                         // merged → /blog/electric-scooter-battery-safety-warning-signs/
  'home-ev-charging-safety-socket-plug-extension-board',    // merged → /guides/charging-without-a-garage/
]);

// Pages that stay live for visitors but carry noindex and are left out of
// the sitemap. Paths are EN, with a trailing slash; the /hi/ twin is covered.
export const NOINDEX_EN = new Set([
  '/blog/ev-battery-reuse-recycling/', // generic; reindex once local recycler data is added
  '/compare/',      // hub with no explanatory text
  '/news/',         // hub with a single item after the merges
  '/calculators/',  // until method, assumptions and a worked example are on the page
]);

const withSlash = (p) => (p.endsWith('/') ? p : `${p}/`);
export function isNoindexPath(pathname) {
  const p = withSlash(pathname);
  const en = p.startsWith('/hi/') ? p.slice(3) : p === '/hi/' ? '/' : p;
  return NOINDEX_EN.has(en);
}
