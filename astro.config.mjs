// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap(),
    sanity({
      projectId: 'your-project-id', // TODO: Update with your project ID
      dataset: 'production',
      useCdn: true,
      studioUrl: '/studio',
    }),
    react(),
  ]
});