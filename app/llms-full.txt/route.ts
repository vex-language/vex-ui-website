import { blog, source } from '@/lib/source';
import { fullText, intro, textResponse } from '@/lib/llms';

export const dynamic = 'force-static';

export async function GET() {
  const pages = [...source.getPages(), ...blog.getPages()];
  const bodies = await Promise.all(pages.map(fullText));
  return textResponse([intro, ...bodies].join('\n\n---\n\n') + '\n');
}
