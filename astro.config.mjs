// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import svelte from '@astrojs/svelte';

// https://astro.build/config
export default defineConfig({
  site: 'https://mithrasbridge.com',
  prefetch: true,
  trailingSlash: 'never',
  integrations: [
    react(),
    markdoc(),
    svelte(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
});
