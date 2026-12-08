import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { archives, getArchive } from '../archive.config.mjs';

const [command, blog, ...extra] = process.argv.slice(2);
const children = new Set();
let stopping = false;

function stop(signal) {
  stopping = true;
  for (const child of children) child.kill(signal);
}

try {
  if (!['dev', 'build'].includes(command) || extra.length) {
    throw new Error('Usage: pnpm dev [blog] or pnpm build [blog]');
  }

  const targets = blog ? [getArchive(blog)] : archives;
  const manifest = new URL(import.meta.resolve('astro/package.json'));
  const { bin } = JSON.parse(await readFile(manifest, 'utf8'));
  const cli = fileURLToPath(new URL(bin.astro, manifest));
  const project = new URL('../', import.meta.url);

  const run = ({ id }) => new Promise((resolve, reject) => {
    const args = [command];
    if (command === 'dev') {
      // Astro's dev content store lives under the root, so each server needs its own root.
      const root = fileURLToPath(new URL(`.astro/dev/${id}/`, project));
      const config = relative(root, fileURLToPath(new URL('astro.config.mjs', project)));
      args.push('--root', root, '--config', config, '--ignore-lock');
    }

    console.log(`\n${command} ${id}`);
    const child = spawn(process.execPath, [cli, ...args], {
      cwd: project,
      env: { ...process.env, TRAVEL_ARCHIVE_BLOG: id },
      stdio: ['ignore', 'inherit', 'inherit'],
    });

    children.add(child);
    child.once('error', reject);
    child.once('close', (code, signal) => {
      children.delete(child);
      if (code === 0 || stopping) resolve();
      else reject(new Error(`${id} ${command} stopped with ${signal ?? `exit code ${code}`}`));
    });
  });

  process.on('SIGINT', () => {
    process.exitCode = 130;
    stop('SIGINT');
  });
  process.on('SIGTERM', () => {
    process.exitCode = 143;
    stop('SIGTERM');
  });

  if (command === 'dev') {
    await Promise.all(targets.map(run));
  } else {
    for (const target of targets) {
      if (stopping) break;
      await run(target);
    }
  }
} catch (error) {
  console.error(error.message);
  stop('SIGTERM');
  process.exitCode = 1;
}
