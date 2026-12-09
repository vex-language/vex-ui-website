import { createElement } from 'react';
import { loader, type LoaderPlugin } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { applyMdxPreset } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import vexGrammar from './vex/vex.tmLanguage.json';
import vexTheme from './vex/theme.json';

const vexIcon =
  '<svg viewBox="0 0 116 100" fill="none"><path d="M0 0H34.5238L70.4286 99.4286H45.5714L0 0Z" fill="#2563EB"/><path d="M116 0H81.4763L45.5715 99.4286H70.4287L116 0Z" fill="#38BDF8"/><path d="M58.0001 65.043L70.4287 99.4287H45.5715L58.0001 65.043Z" fill="#1E3A8A"/></svg>';

const mdxOptions = applyMdxPreset({
  rehypeCodeOptions: {
    // Code stays dark in both themes, as on the home page.
    themes: { light: vexTheme as never, dark: vexTheme as never },
    langs: [vexGrammar as never, 'sh', 'bash', 'json', 'yaml', 'toml', 'xml', 'swift', 'kotlin'],
    icon: { extend: { vex: vexIcon } },
    // Lets analytics name the language of a copied block.
    addLanguageClass: true,
  },
});

// `badge` in a page's frontmatter adds a label after its name in the sidebar.
const docsPageSchema = pageSchema.extend({ badge: pageSchema.shape.description });

const sidebarBadges: LoaderPlugin = {
  transformPageTree: {
    file(node, filePath) {
      const file = filePath ? this.storage.read(filePath) : undefined;
      const badge = file?.format === 'page' ? (file.data as { badge?: string }).badge : undefined;
      if (!badge) return node;
      return {
        ...node,
        name: createElement(
          'span',
          { className: 'flex flex-1 items-center gap-2' },
          node.name,
          createElement(
            'span',
            { className: 'ms-auto rounded-full border border-line px-1.5 text-[11px] leading-4 font-medium text-faint' },
            badge,
          ),
        ),
      };
    },
  },
};

const docs = defineDocs({
  dir: 'content/docs',
  docs: { schema: docsPageSchema, mdxOptions, postprocess: { includeProcessedMarkdown: true } },
  meta: { schema: metaSchema },
});

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  plugins: [sidebarBadges],
});

const blogPosts = defineDocs({
  dir: 'content/blog',
  docs: { schema: pageSchema, mdxOptions, postprocess: { includeProcessedMarkdown: true } },
  meta: { schema: metaSchema },
});

export const blog = loader({
  baseUrl: '/blog',
  source: blogPosts.toFumadocsSource(),
});
