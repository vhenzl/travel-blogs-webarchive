import type { CollectionEntry } from 'astro:content';

export function getExcerpt(entry: CollectionEntry<'posts' | 'pages'>) {
  const frontmatter = entry.rendered?.metadata?.frontmatter as Record<string, unknown> | undefined;
  const excerpt = frontmatter?.archiveExcerpt;
  return typeof excerpt === 'string' ? excerpt : '';
}
