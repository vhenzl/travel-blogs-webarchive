import { readdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getArchive } from '../../../archive.config.mjs';

export const getStaticPaths = (async () => {
  const directory = resolve('content', getArchive().id, 'images');
  const entries = await readdir(directory, { withFileTypes: true });

  return entries.filter((entry) => entry.isFile() && /\.jpe?g$/i.test(entry.name)).map(({ name }) => ({
    params: { file: name },
    props: { path: join(directory, name) },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const photo = await readFile(props.path);
  return new Response(new Uint8Array(photo), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
};
