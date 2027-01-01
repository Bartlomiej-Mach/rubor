import { statSync } from 'node:fs';
import react from '@astrojs/react';
import { defineConfig, fontProviders } from 'astro/config';

const modelSize = statSync('src/assets/models/rubor-lipstick.glb').size;

export default defineConfig({
  site: 'https://rubor.netlify.app',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react()],
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Anton',
      cssVariable: '--font-anton',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'Instrument Sans',
      cssVariable: '--font-instrument-sans',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
    },
  ],
  vite: {
    define: { 'import.meta.env.MODEL_SIZE': modelSize },
    css: { preprocessorOptions: { scss: { loadPaths: ['src/styles'] } } },
  },
});
