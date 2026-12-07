import type { InferPageType } from 'fumadocs-core/source';
import { flattenTree } from 'fumadocs-core/page-tree';
import { blog, source } from '@/lib/source';
import { siteUrl } from '@/lib/site';

type Page = InferPageType<typeof source> | InferPageType<typeof blog>;

export const intro = `# Vex UI

> Vex UI is an open-source framework for building iOS and Android apps from a single codebase in the Vex language, drawn with each platform's own widgets and compiled to machine code.

The 1.0 API is in preview. The Vex language itself is documented at https://vexlang.org.

Every page below is also available as Markdown: add \`.md\` to its URL.`;

export function link(page: Page) {
  const desc = page.data.description ? `: ${page.data.description}` : '';
  return `- [${page.data.title}](${siteUrl}${page.url})${desc}`;
}

export async function fullText(page: Page) {
  const body = await page.data.getText('processed');
  return `# ${page.data.title} (${siteUrl}${page.url})\n\n${body.replace(/ \[#[\w-]+\]$/gm, '').trim()}`;
}

/// Docs pages grouped by top-level sidebar folder, in sidebar order.
export function sections() {
  const byUrl = new Map(source.getPages().map((p) => [p.url, p]));
  const groups: { name: string; pages: InferPageType<typeof source>[] }[] = [];
  for (const node of source.getPageTree().children) {
    const items = flattenTree([node]).flatMap((item) => byUrl.get(item.url) ?? []);
    if (!items.length) continue;
    const name = node.type === 'folder' && typeof node.name === 'string' ? node.name : 'Docs';
    const last = groups.at(-1);
    if (last && last.name === name) last.pages.push(...items);
    else groups.push({ name, pages: items });
  }
  return groups;
}

export function textResponse(body: string) {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
