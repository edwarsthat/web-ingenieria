import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blogs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blogs' }),
  schema: z.object({
    title:   z.string(),
    summary: z.string(),
    author:  z.string().default('SigmaPro'),
    date:    z.coerce.date(),
    lang:    z.enum(['es', 'en']),
    photo:   z.string().optional(),
    tags:    z.array(z.string()).default([]),
  }),
});

export const collections = { blogs };
