// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://portofolio-ken-octavius.vercel.app',
  base: '/',
  output: 'static',
  // directory format (about/index.html) so clean URLs like /about resolve correctly on Vercel
  build: {
    format: 'directory',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
