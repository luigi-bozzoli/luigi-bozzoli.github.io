import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luigi-bozzoli.github.io',
  integrations: [sitemap()],
});
