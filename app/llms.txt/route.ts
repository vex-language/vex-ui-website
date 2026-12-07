import { blog } from '@/lib/source';
import { intro, link, sections, textResponse } from '@/lib/llms';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const parts = [intro];
  for (const { name, pages } of sections()) parts.push(`## ${name}\n\n${pages.map(link).join('\n')}`);
  parts.push(`## Blog\n\n${blog.getPages().map(link).join('\n')}`);
  parts.push(`## Optional\n\n- [Full documentation](${siteUrl}/llms-full.txt): every docs page and blog post as one Markdown file`);
  return textResponse(parts.join('\n\n') + '\n');
}
