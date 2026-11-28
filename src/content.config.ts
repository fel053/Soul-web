import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Sin campo "veto": SOUL podría escribirlo él mismo.
// El veto vive en git: cada post llega por una rama post/NNN
// y solo entra a main cuando Felipe hace el merge.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    number: z.number().int().nonnegative(), // número de negativo
    excerpt: z.string(),
  }),
});

export const collections = { posts };
