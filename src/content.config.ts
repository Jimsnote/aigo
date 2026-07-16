import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const toolsCollection = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/tools',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/\\/g, '/')
  }),
  schema: z.object({
    name: z.string(),
    locale: z.enum(['zh', 'en']),
    slug: z.string(),
    category: z.string(),
    categorySlug: z.string(),
    website: z.string().url(),
    rating: z.number().min(0).max(10),
    price: z.string(),
    excerpt: z.string().max(200),
    summary: z.string(),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    bestFor: z.array(z.string()),
    faq: z.array(
      z.object({
        question: z.string(),
        answer: z.string()
      })
    ).optional()
  })
});

export const collections = {
  tools: toolsCollection
};
