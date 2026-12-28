/**
 * Remark plugin: prepend the site base path to absolute image URLs in markdown.
 * Needed because Astro's `base` config does not rewrite plain markdown image paths.
 */
export function remarkRebaseImages(base) {
  return () => (tree) => {
    if (!base || base === '/') return;
    const trimmed = base.replace(/\/$/, '');

    tree.children?.forEach(visit);

    function visit(node) {
      if (node.type === 'image' && node.url?.startsWith('/')) {
        node.url = trimmed + node.url;
      }
      if (node.type === 'link' && node.url?.startsWith('/')) {
        node.url = trimmed + node.url;
        node.children?.forEach(visit);
      }
      if (node.children) node.children.forEach(visit);
    }
  };
}
