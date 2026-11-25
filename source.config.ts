import { defineDocs, defineConfig } from 'fumadocs-mdx/config';

interface HastNode {
  type?: string;
  tagName?: string;
  name?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  attributes?: Array<{
    type?: string;
    name?: string;
    value?: unknown;
  }>;
}

function slugifyTitle(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

function getStringAttr(node: HastNode, name: string): string | undefined {
  const attr = node.attributes?.find(
    (a) => a.type === 'mdxJsxAttribute' && a.name === name && typeof a.value === 'string'
  );
  return typeof attr?.value === 'string' ? attr.value : undefined;
}

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

/** Registers <ResourceCard> entries in Fumadocs TOC ("On this page") via hidden [toc] headings. */
function rehypeResourceCardToc() {
  return (tree: HastNode) => {
    const seenIds = new Set<string>();

    const collectHeadingIds = (node: HastNode) => {
      if (node.type === 'element' && node.tagName && HEADING_TAGS.has(node.tagName)) {
        const id = node.properties?.id;
        if (typeof id === 'string') seenIds.add(id);
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) collectHeadingIds(child);
      }
    };

    const insertTocMarkers = (node: HastNode) => {
      if (!Array.isArray(node.children)) return;

      const nextChildren: HastNode[] = [];
      for (const child of node.children) {
        insertTocMarkers(child);
        nextChildren.push(child);

        if (
          (child.type === 'mdxJsxFlowElement' || child.type === 'mdxJsxTextElement') &&
          child.name === 'ResourceCard'
        ) {
          const title = getStringAttr(child, 'title');
          if (!title) continue;

          const explicitId = getStringAttr(child, 'id');
          const baseId = explicitId || slugifyTitle(title) || 'resource';
          let uniqueId = baseId;
          let suffix = 2;
          while (seenIds.has(uniqueId)) {
            uniqueId = `${baseId}-${suffix++}`;
          }
          seenIds.add(uniqueId);

          if (!explicitId) {
            child.attributes = child.attributes ?? [];
            child.attributes.push({
              type: 'mdxJsxAttribute',
              name: 'id',
              value: uniqueId,
            });
          }

          nextChildren.push({
            type: 'element',
            tagName: 'h3',
            properties: { id: uniqueId },
            children: [{ type: 'text', value: `${title} [toc]` }],
          });
        }
      }
      node.children = nextChildren;
    };

    collectHeadingIds(tree);
    insertTocMarkers(tree);
  };
}

export const docs = defineDocs({
  dir: 'content/docs',
});

export default defineConfig({
  mdxOptions: {
    rehypePlugins: (plugins) => [rehypeResourceCardToc, ...plugins],
  },
});
