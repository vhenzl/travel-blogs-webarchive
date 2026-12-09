import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

const dayIndexTitleFormat = new Intl.DateTimeFormat('cs-CZ', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

const postTitleFormat = new Intl.DateTimeFormat('cs-CZ', {
  timeZone: 'Europe/Prague',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export async function getPosts() {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => a.id.localeCompare(b.id));
}

export function formatDayIndexTitle(routeDate: string) {
  // ISO date-only strings parse as midnight UTC.
  return dayIndexTitleFormat.format(Date.parse(routeDate));
}

export function formatPostTitle(post: PostEntry) {
  return postTitleFormat.format(post.data.date);
}
