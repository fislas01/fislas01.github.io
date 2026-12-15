// Configuración del sitio. Si comprás un dominio propio, cambiá `site` por esa dirección.
import { defineConfig } from 'astro/config';
import { rehypePendientes } from './src/lib/rehype-pendientes.mjs';

export default defineConfig({
  site: 'https://fislas01.github.io',
  trailingSlash: 'always',
  markdown: { rehypePlugins: [rehypePendientes] },
  build: { inlineStylesheets: 'always' },
  // Direcciones viejas que siguen funcionando.
  redirects: { '/demos/comunicar/': '/demos/del-mensaje-al-acuerdo/' },
});
