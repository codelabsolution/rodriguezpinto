import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages define estas variables en .github/workflows/publicar.yml
  site: process.env.SITIO_URL ?? 'https://www.edificiorodriguezpinto.cl',
  base: process.env.SITIO_BASE ?? '/',
  server: { port: 4400 },
  devToolbar: { enabled: false },
});
