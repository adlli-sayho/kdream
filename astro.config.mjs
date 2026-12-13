// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import siteData from './src/data/site.json' with { type: 'json' };

// https://astro.build/config
export default defineConfig({
  site: siteData.siteUrl || 'https://kdream.pages.dev',
  output: 'static',
  integrations: [sitemap()],
});