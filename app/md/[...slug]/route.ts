import { notFound } from 'next/navigation';
import { blog, source } from '@/lib/source';
import { fullText, textResponse } from '@/lib/llms';

export const dynamic = 'force-static';
export const dynamicParams = false;

const pages = () => [...source.getPages(), ...blog.getPages()];

/// `/docs/a/b` is served as `/md/docs/a/b.md`, and `/docs` as `/md/docs.md`.
const mdPath = (url: string) => `${url.slice(1)}.md`.split('/');

export function generateStaticParams() {
  return pages().map((page) => ({ slug: mdPath(page.url) }));
}

export async function GET(_req: Request, { params }: RouteContext<'/md/[...slug]'>) {
  const { slug } = await params;
  const page = pages().find((p) => mdPath(p.url).join('/') === slug.join('/'));
  if (!page) notFound();
  return textResponse(`${await fullText(page)}\n`);
}
