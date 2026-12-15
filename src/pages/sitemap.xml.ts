import { getCollection } from 'astro:content';
import { rutas } from '../i18n/ui';

export async function GET({ site }: { site: URL }) {
  const casos = await getCollection('casos', (c) => c.data.publicado);
  const demos = await getCollection('demos');
  const urls = ['/', '/en/', ...casos.map((c) => `${rutas[c.data.idioma].casos}${c.data.slug}/`), ...demos.map((d) => ((d.data as any).idioma === 'en' ? `/en/demos/${(d.data as any).slug}/` : `/demos/${(d.data as any).slug}/`))];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
