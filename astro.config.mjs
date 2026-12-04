// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://kidsworksheetsmaker.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => {
        const url = new URL(page);
        const p = url.pathname.replace(/\/$/, '');
        return !['/404', '/privacy', '/terms', '/about', '/contact', '/affiliate-disclosure'].includes(p);
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
