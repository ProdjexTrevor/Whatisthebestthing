// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// IMPORTANT: set `site` to your real domain before launch. Search engines use it for
// canonical URLs, the sitemap, the RSS feed and share previews.
export default defineConfig({
  site: 'https://whatisthebestthing.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
});
