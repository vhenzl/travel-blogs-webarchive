import type { ImageMetadata } from 'astro';
import { getArchive } from '../../archive.config.mjs';

const sources = import.meta.glob<ImageMetadata>('@archive-content/assets/*.{jpg,png}', {
  eager: true,
  import: 'default',
});
export const archiveBanners = getArchive().banners.map(({ file, alt }) => {
  const source = Object.keys(sources).find((path) => path.endsWith(`/assets/${file}`));
  if (!source) throw new Error(`Missing header image ${file}`);

  return { file, src: sources[source], alt };
});
