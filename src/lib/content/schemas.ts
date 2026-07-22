import { z } from "zod";

export const projectMetadataSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),

  status: z.enum(["En développement", "Terminé", "Maintenance"]),

  stack: z.array(z.string()).min(1),

  featured: z.boolean().default(false),
  order: z.number().int().nonnegative().default(0),

  publishedAt: z.string().min(1),
  updatedAt: z.string().optional(),

  repository: z.string().url().optional(),
  website: z.string().url().optional(),
  image: z.string().optional(),

  role: z.string().optional(),
  duration: z.string().optional(),
  context: z.string().optional(),
});

export const articleMetadataSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),

  tags: z.array(z.string()).default([]),

  publishedAt: z.string().min(1),
  updatedAt: z.string().optional(),

  readingTime: z.string().min(1),
  published: z.boolean().default(true),

  image: z.string().optional(),
});