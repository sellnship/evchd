// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync } from 'node:fs';

// Keep empty hubs out of the sitemap (their pages are also noindex). The
// glossary has no entries yet; it re-enters the sitemap once a .md exists.
const hasMd = (dir) => {
  try { return readdirSync(dir, { recursive: true }).some((f) => String(f).endsWith('.md')); } catch { return false; }
};
const glossaryEmpty = !hasMd('./src/content/glossary');

// https://astro.build/config
// Static output (default) — Vercel auto-detects the Astro framework preset
// (build: `astro build`, output: `dist/`). No adapter needed for a static build.
export default defineConfig({
  site: 'https://www.evchandigarh.in',
  integrations: [
    sitemap({
      filter: (page) => !(glossaryEmpty && /\/(hi\/)?glossary\//.test(new URL(page).pathname)),
    }),
  ],
});
