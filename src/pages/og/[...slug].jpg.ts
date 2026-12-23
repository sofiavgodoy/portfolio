import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';

// Link-preview pictures (LinkedIn, iMessage, Slack): 1200×630 JPGs, because not every
// app reads WebP. The home picture fills the frame; covers are fitted whole.
export const getStaticPaths: GetStaticPaths = async () => {
  const work = await getCollection('work', (p) => !p.data.draft);
  const play = await getCollection('playground', (p) => !p.data.draft);
  return [
    { params: { slug: 'home' }, props: { src: '/images/about/headshot.webp', fit: 'cover' } },
    ...work.map((p) => ({ params: { slug: `work/${p.id}` }, props: { src: p.data.cover, fit: 'contain' } })),
    ...play.map((p) => ({ params: { slug: `playground/${p.id}` }, props: { src: p.data.cover, fit: 'contain' } })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const background = '#fcfaf8';
  const jpg = await sharp(`public${props.src}`)
    .resize(1200, 630, { fit: props.fit, background, position: 'top' })
    .flatten({ background })
    .jpeg({ quality: 82 })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
