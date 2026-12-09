import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

const dateFormat = new Intl.DateTimeFormat('cs-CZ', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export async function getPosts() {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => a.id.localeCompare(b.id));
}

export function formatDay(day: string) {
  return dateFormat.format(new Date(`${day}T00:00:00Z`));
}

export function formatPostTitle(post: PostEntry) {
  // The path records local publication time, including posts whose UTC date differs.
  const [day, time] = post.id.split('/');
  return `${formatDay(day)} v ${time.replace('-', ':')}`;
}
