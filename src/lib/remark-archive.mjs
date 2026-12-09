import { join, relative, sep } from 'node:path';
import { toString } from 'mdast-util-to-string';
import { visitParents } from 'unist-util-visit-parents';

const excerptLength = 190;

function excerptText(node) {
  if (node.type === 'break') return ' ';
  if (node.children) return node.children.map(excerptText).join('');
  return toString(node, { includeImageAlt: false, includeHtml: false });
}

function makeExcerpt(tree) {
  const text = tree.children
    .filter((node) => node.type === 'paragraph')
    .map(excerptText)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= excerptLength) return text;

  const wordBoundary = text.lastIndexOf(' ', excerptLength);
  return `${text.slice(0, wordBoundary > 0 ? wordBoundary : excerptLength)}…`;
}

export function remarkArchive({ imageDirectory }) {
  return (tree, file) => {
    const { frontmatter } = file.data.astro;
    frontmatter.archiveExcerpt = makeExcerpt(tree);

    const headings = tree.children.filter((node) => node.type === 'heading');
    const firstLevel = Math.min(...headings.map((node) => node.depth));
    for (const heading of headings) {
      heading.depth = Math.min(6, heading.depth - firstLevel + 2);
    }

    let prioritizedImage = false;
    let firstPhoto;
    visitParents(tree, 'image', (image, ancestors) => {
      if (!image.url.startsWith('/images/')) return;

      const originalUrl = image.url;
      const filename = decodeURIComponent(originalUrl.slice('/images/'.length));
      if (!firstPhoto && /^[^/]+\.jpe?g$/i.test(filename)) {
        const alt = image.alt?.trim();
        firstPhoto = { path: originalUrl, alt: alt && !/\.jpe?g$/i.test(alt) ? alt : undefined };
      }

      const localImage = relative(file.dirname, join(imageDirectory, filename));
      // A relative source lets Astro optimize the image while the link serves the original file.
      image.url = localImage.split(sep).join('/');

      const attributes = { sizes: 'min(100vw - 2 * clamp(1rem, 3vw, 2rem), 43rem)' };
      if (!prioritizedImage && ancestors[1] === tree.children[0]) {
        attributes.loading = 'eager';
        attributes.fetchpriority = 'high';
        prioritizedImage = true;
      }
      image.data = { hProperties: attributes };

      if (ancestors.some((node) => node.type === 'link' || node.type === 'linkReference')) return;

      const parent = ancestors.at(-1);
      parent.children[parent.children.indexOf(image)] = {
        type: 'link',
        url: originalUrl,
        children: [image],
      };
    });

    frontmatter.archivePhoto = firstPhoto;
  };
}
