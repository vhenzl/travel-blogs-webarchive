import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import { getArchive } from './archive.config.mjs';
import { remarkArchive } from './src/lib/remark-archive.mjs';

const archive = getArchive();
const contentDirectory = new URL(`./content/${archive.id}/`, import.meta.url);
const projectPath = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  site: archive.url,
  output: 'static',
  srcDir: projectPath('./src/'),
  outDir: projectPath(`./dist/${archive.id}/`),
  cacheDir: projectPath(`./node_modules/.astro/${archive.id}/`),
  server: { port: archive.port },
  markdown: {
    processor: unified({
      remarkPlugins: [[remarkArchive, fileURLToPath(new URL('images/', contentDirectory))]],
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
