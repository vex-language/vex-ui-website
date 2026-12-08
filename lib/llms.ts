import type { InferPageType } from 'fumadocs-core/source';
import { flattenTree } from 'fumadocs-core/page-tree';
import { blog, source } from '@/lib/source';
import { siteUrl } from '@/lib/site';
import { githubOrg, vexSite } from '@/lib/links';

type Page = InferPageType<typeof source> | InferPageType<typeof blog>;

export const intro = `# Vex UI

> Vex UI is the open-source, declarative UI framework for the Vex programming language. One Vex codebase builds native iOS and Android apps: views are drawn with each platform's own widgets (UIKit on iOS, Android Views on Android) and the app is compiled to machine code.

Key facts:

- Website: ${siteUrl}. Source: ${githubOrg}/vex-ui. The Vex language: ${vexSite}.
- Status: in preview and not yet released. The docs describe the 1.0 API; current progress per platform is at ${siteUrl}/docs#status.
- Screens are plain Vex structs with a \`body\`, state is a value you read and assign, and there is no markup or separate layout language.
- Install: ${siteUrl}/docs/get-started/install. First app: ${siteUrl}/docs/get-started/first-app.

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
