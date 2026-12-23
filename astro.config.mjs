import { defineConfig } from 'astro/config';
import rehypeBase from './rehype-base.mjs';

// Hosted on GitHub Pages at https://sofiavgodoy.github.io/portfolio/
// With a custom domain (or a repo named sofiavgodoy.github.io), set `site` to
// that URL and `base` to '/'.
const site = 'https://sofiavgodoy.github.io';
const base = '/portfolio';

export default defineConfig({
  site,
  base,
  prefetch: true,
  // Old addresses of pages that moved, so shared links keep working.
  redirects: {
    '/work/jellycat-passport': `${base}/playground/jellycat-passport/`,
  },
  markdown: {
    rehypePlugins: [[rehypeBase, { base }]],
  },
});
