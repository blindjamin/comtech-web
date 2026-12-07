// Sin @ts-check: el config lee process.env y el proyecto no incluye @types/node.
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// En GitHub Pages el sitio vive en /comtech-web; en Docker/Cloud Run queda en la raíz.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  base,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
