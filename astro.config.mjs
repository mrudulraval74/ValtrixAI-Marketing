import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical URL for SEO (canonical links, Open Graph, sitemap).
// Defaults to the official company domain; set SITE_URL in the Render
// environment to override it (e.g. https://veriqon-technologies.onrender.com).
const site = (process.env.SITE_URL || 'https://veriqontechnologies.in').replace(/\/$/, '');

// https://astro.build/config
export default defineConfig({
  site,
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  // Short product URLs that point to the canonical product pages.
  redirects: {
    '/veriqon-one': '/products/veriqon-one',
    // Valtrix was renamed VERIQON ONE; keep old links working.
    '/valtrix': '/products/veriqon-one',
    '/products/valtrix': '/products/veriqon-one',
    '/fitdecoded': '/products/fitdecoded',
    // Was an exact duplicate of the AI Studio page.
    '/studios/ai-end-to-end': '/studios/ai-studio',
  },
  build: {
    format: 'directory',
  },
});
