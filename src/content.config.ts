import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { getArchive } from '../archive.config.mjs';

const { id } = getArchive();

export const collections = {
  archive: defineCollection({
    loader: glob({
      base: new URL(`../content/${id}/`, import.meta.url),
      pattern: ['posts/????-??-??/??-??.md', 'pages/*.md'],
      generateId: ({ entry }) => entry.slice(entry.indexOf('/') + 1, -'.md'.length),
    }),
    schema: z.object({
      wpUrlPath: z.string().startsWith('/'),
      date: z.coerce.date(),
      location: z.object({ lat: z.number(), lng: z.number() }).nullable(),
    }),
  }),
};
