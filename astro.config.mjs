import { hash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { getArchive } from './archive.config.mjs';
import { remarkArchive } from './src/lib/remark-archive.mjs';
import { getCanonicalPageUrl } from './src/lib/urls.mjs';

const archive = getArchive();
const contentDirectory = new URL(`./content/${archive.id}/`, import.meta.url);
const projectPath = (path) => fileURLToPath(new URL(path, import.meta.url));
const remarkArchiveOptions = {
  imageDirectory: fileURLToPath(new URL('images/', contentDirectory)),
  // Astro hashes these options when deciding whether to reuse rendered content.
  sourceDigest: hash(
    'sha256',
    readFileSync(new URL('./src/lib/remark-archive.mjs', import.meta.url)),
  ),
};

export default defineConfig({
  site: archive.url,
  output: 'static',
  build: { assets: 'assets' },
  integrations: [
    sitemap({
      serialize(entry) {
        const { pathname } = new URL(entry.url);
        return { ...entry, url: getCanonicalPageUrl(pathname, archive.url).href };
      },
    }),
  ],
  srcDir: projectPath('./src/'),
  outDir: projectPath(`./dist/${archive.id}/`),
  cacheDir: projectPath(`./node_modules/.astro/${archive.id}/`),
  server: { port: archive.port },
  markdown: {
    processor: unified({
      remarkPlugins: [[remarkArchive, remarkArchiveOptions]],
      smartypants: false,
    }),
  },
  image: {
    layout: 'constrained',
    breakpoints: [320, 480, 688, 960, 1376],
  },
  vite: {
    cacheDir: projectPath(`./node_modules/.vite/${archive.id}/`),
    resolve: {
      alias: { '@archive-content': fileURLToPath(contentDirectory) },
    },
    server: { strictPort: true, fs: { allow: [projectPath('./')] } },
  },
});
