import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    title: z.string(),
    toolPath: z.string(),
    description: z.string(),
    category: z.string().default('문서·텍스트'),
    icon: z.string().default('🛠️'),
    badge: z.string().optional().default(''),
    order: z.number().default(10),
    featured: z.boolean().default(true),
    published: z.boolean().default(true),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string().default('생산성 팁'),
    tags: z.array(z.string()).optional().default([]),
    thumbnail: z.string().optional(),
    featured: z.boolean().default(false),
    published: z.boolean().default(true),
  }),
});

export const collections = { tools, posts };
