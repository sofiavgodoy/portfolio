import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// A "lens" is a short, scannable read of the project for one audience.
const lensItem = z.object({ label: z.string(), text: z.string() });

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    kicker: z.string(),
    disciplines: z.array(z.enum(['strategy', 'ux', 'visual'])),
    year: z.string(),
    summary: z.string(),
    // Shorter one-liner for the work cards (defaults to summary).
    card: z.string().optional(),
    // Role card details (from LinkedIn): job title, organization, logo, dates.
    role: z.string().optional(),
    org: z.string().optional(),
    logo: z.string().optional(),
    when: z.string().optional(),
    cover: z.string(),
    // Optional image for the homepage sneak peek strip (defaults to cover).
    peek: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
    draft: z.boolean().default(false),
    // false keeps the page live (linked from About) but leaves it off the work grids.
    listed: z.boolean().default(true),
    // Story layout: chapters that read top to bottom, with a short reference card instead of the brief and lenses.
    story: z.boolean().default(false),
    // What the organization or project is, for a reader who has never heard of it (shown under the reference card).
    intro: z.object({ name: z.string(), text: z.string(), link: z.object({ label: z.string(), href: z.string() }).optional() }).optional(),
    // Key figures shown with the intro. Real, sourced numbers only.
    numbers: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    team: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    // Who / what / when / where / why / result, shown as a strip at the top of the case study.
    brief: z
      .object({ who: z.string(), what: z.string(), when: z.string(), where: z.string().optional(), why: z.string(), result: z.string() })
      .optional(),
    lenses: z
      .object({ strategist: z.array(lensItem), designer: z.array(lensItem) })
      .optional(),
  }),
});

const playground = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/playground' }),
  schema: z.object({
    title: z.string(),
    kicker: z.string(),
    kind: z.string(),
    // What the organization or project is, for a reader who has never heard of it (shown under the reference card).
    intro: z.object({ name: z.string(), text: z.string(), link: z.object({ label: z.string(), href: z.string() }).optional() }).optional(),
    // Key figures shown with the intro. Real, sourced numbers only.
    numbers: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    cover: z.string(),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, playground };
