import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { getArchive } from '../archive.config.mjs';

const { id } = getArchive();
const base = new URL(`../content/${id}/`, import.meta.url);
const generateId = ({ entry }: { entry: string }) => entry.slice(0, -'.md'.length);
const exportMetadata = z.object({
  wpUrlPath: z.string().startsWith('/'),
  date: z.coerce.date(),
  location: z.object({ lat: z.number(), lng: z.number() }).nullable(),
});

export const collections = {
  posts: defineCollection({
    loader: glob({
      base: new URL('posts/', base),
      pattern: '????-??-??/??-??.md',
      generateId,
    }),
    schema: exportMetadata,
  }),
  pages: defineCollection({
    loader: glob({ base: new URL('pages/', base), pattern: '*.md', generateId }),
    schema: exportMetadata.extend({
      title: z.string().trim().min(1).optional(),
    }),
  }),
};
