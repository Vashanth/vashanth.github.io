// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const siteUrl = 'https://vashanth.github.io';

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  integrations: [
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  output: 'static',
  build: {
    format: 'directory'
  }
});