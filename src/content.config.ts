import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    categoryKey: z.enum(['culture', 'finance', 'education', 'agriculture']),
    year: z.coerce.string(),
    client: z.string(),
    duration: z.string().optional(),
    summary: z.string(),
    featured: z.boolean().default(false),
    theme: z.enum(['museum', 'finance', 'education', 'wallet', 'agriculture']),
    tech: z.array(z.string()),
    challenge: z.string(),
    solution: z.string(),
    results: z.array(
      z.object({
        metric: z.string(),
        value: z.coerce.string(),
        desc: z.string(),
      }),
    ),
    highlights: z.array(z.string()).default([]),
    testimonial: z.string().optional(),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    readingTime: z.string(),
  }),
});

export const collections = { projects, insights };


