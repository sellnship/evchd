// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isNoindexPath } from './src/data/seo-policy.mjs';

// Keep empty hubs out of the sitemap (their pages are also noindex). The
// glossary has no entries yet; it re-enters the sitemap once a .md exists.
const hasMd = (dir) => {
  try { return readdirSync(dir, { recursive: true }).some((f) => String(f).endsWith('.md')); } catch { return false; }
};
const glossaryEmpty = !hasMd('./src/content/glossary');

// Page URLs are canonical WITH a trailing slash (/about/). Templates, markdown
// and DB blog bodies often link without it (/about), which the host answers
// with a redirect. After the build, rewrite every internal page link in the
// HTML to its canonical form so visitors and crawlers never take that hop.
// Only extension-less paths are touched (never assets, feeds or files).
const SITE_HOSTS = '(?:https://(?:www\\.)?evchandigarh\\.in)?';
const LINK_RE = new RegExp(`href="(${SITE_HOSTS})(/[^"?#.]*?[^/"?#.])([?#][^"]*)?"`, 'g');
const trailingSlashLinks = () => ({
  name: 'trailing-slash-links',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []);
      for (const file of walk(root)) {
        const html = readFileSync(file, 'utf8');
        const out = html.replace(LINK_RE, (m, host, path, rest = '') =>
          path.startsWith('/admin') || path.startsWith('/_') ? m : `href="${host}${path}/${rest}"`);
        if (out !== html) writeFileSync(file, out);
      }
    },
  },
});

// https://astro.build/config
// Static output (default) — Vercel auto-detects the Astro framework preset
// (build: `astro build`, output: `dist/`). No adapter needed for a static build.
export default defineConfig({
  site: 'https://www.evchandigarh.in',
  integrations: [
    trailingSlashLinks(),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        if (glossaryEmpty && /\/(hi\/)?glossary\//.test(path)) return false;
        return !isNoindexPath(path);
      },
    }),
  ],
});
