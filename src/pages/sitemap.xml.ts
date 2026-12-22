import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { u } from '../lib/url';

// Every public page, for Google Search Console. Drafts never appear here.
export const GET: APIRoute = async ({ site }) => {
  const work = await getCollection('work', (p) => !p.data.draft);
  const play = await getCollection('playground', (p) => !p.data.draft);
  const paths = [
    '/', '/work', '/about', '/playground', '/contact',
    ...work.map((p) => `/work/${p.id}`),
    ...play.map((p) => `/playground/${p.id}`),
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(u(p), site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
