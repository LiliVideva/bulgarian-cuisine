/**
 * Sätteri mdast plugin: prepend the site base path to absolute image/link URLs.
 * Needed because Astro's `base` config does not rewrite plain markdown image paths.
 * Uses ctx.setProperty because Sätteri nodes are backed by a Rust arena.
 */
export function remarkRebaseImages(base) {
  if (!base || base === '/') return false;
  const trimmed = base.replace(/\/$/, '');
  return {
    name: 'rebase-images',
    image(node, ctx) {
      if (node.url?.startsWith('/')) {
        ctx.setProperty(node, 'url', trimmed + node.url);
      }
    },
    link(node, ctx) {
      if (node.url?.startsWith('/')) {
        ctx.setProperty(node, 'url', trimmed + node.url);
      }
    },
  };
}
