import { getCollection } from 'astro:content';

async function loadPages() {
  const pages = await getCollection('pages');
  return pages.sort((a, b) => a.id.localeCompare(b.id)).map((page) => ({
    slug: page.id,
    title: page.data.title ?? page.id,
    page,
  }));
}

let buildPages: ReturnType<typeof loadPages> | undefined;

export function getPages() {
  // Dev reads the current collection so changes made while the server runs are visible.
  if (import.meta.env.DEV) return loadPages();
  return buildPages ??= loadPages();
}
