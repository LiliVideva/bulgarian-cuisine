/**
 * Mdast plugin: wraps recipe images in a collapsed <details> element.
 * Hast plugin: marks <h2> elements whose text is "Източник" with a class.
 */

export function remarkWrapImages() {
  return {
    name: 'wrap-images',
    image(node, ctx) {
      ctx.replaceNode(node, [
        { raw: '<details class="recipe-photo"><summary>Снимка</summary>', mdxExpressions: false },
        node,
        { raw: '</details>', mdxExpressions: false },
      ]);
    },
  };
}

export function hastMarkSource() {
  return {
    name: 'mark-source',
    element: {
      filter: ['h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node, ctx) {
        if (ctx.textContent(node).trim() === 'Източник') {
          ctx.setProperty(node, 'className', 'recipe-source-heading');
        }
      },
    },
  };
}
