// @ts-check
import { defineConfig } from 'astro/config';

// Sitio 100% estático. Sin adaptador: Vercel sirve /dist tal cual.
export default defineConfig({
  // TODO: reemplazar por el dominio .cl cuando exista.
  site: 'https://soul-web.vercel.app',
});
