import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { visit } from 'unist-util-visit';

const publicDir = new URL('../../public/', import.meta.url);

// Lazy-loads markdown images, and sets width/height on the ones in public/ so
// the page doesn't jump as they load. Must run before rehypeBaseUrl, which
// changes the image paths.
export function rehypeLazyImages() {
  return async (tree) => {
    const images = [];
    visit(tree, 'element', (node) => {
      if (node.tagName === 'img' && typeof node.properties?.src === 'string') {
        images.push(node);
      }
    });

    await Promise.all(images.map(async ({ properties }) => {
      properties.loading ??= 'lazy';
      properties.decoding ??= 'async';

      if (/^\/(?!\/)/.test(properties.src) && !properties.width && !properties.height) {
        const file = fileURLToPath(new URL(properties.src.slice(1), publicDir));
        const { width, height } = await sharp(file).metadata().catch((error) => {
          throw new Error(`Could not read image "${properties.src}" from public/`, { cause: error });
        });
        properties.width = width;
        properties.height = height;
      }
    }));
  };
}
