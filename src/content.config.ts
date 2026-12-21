import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence: what it is and who it is for. */
      summary: z.string(),
      order: z.number(),
      /** Featured projects get a picture on the home page; the rest are listed below them. */
      featured: z.boolean().default(false),
      client: z.string(),
      role: z.string(),
      period: z.string(),
      stack: z.array(z.string()),
      link: z.object({ href: z.url(), label: z.string() }).optional(),
      cover: image(),
      coverAlt: z.string(),
      coverNote: z.string().optional(),
      /** The path data takes, left to right. */
      flow: z.array(z.object({ title: z.string(), items: z.array(z.string()) })).optional(),
    }),
});

export const collections = { work };
