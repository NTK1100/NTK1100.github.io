import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.enum(['SOC/SOAR', 'Detection', 'DFIR/CTF', 'Automation'])).min(1),
    externalUrl: z.string().url().optional(),
    externalLabel: z.string().optional(),
    venue: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
