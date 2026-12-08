import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocsBody, DocsDescription, DocsPage, DocsTitle, EditOnGitHub } from 'fumadocs-ui/layouts/docs/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { source } from '@/lib/source';
import { getMDXComponents } from '@/components/mdx';
import { JsonLd } from '@/components/json-ld';
import { lastModified } from '@/lib/git';
import { docsDescription, docsStructuredData, docsTitle, markdownUrl, ogImageUrl, social } from '@/lib/seo';

const repo = 'https://github.com/vex-language/vex-ui-website';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <JsonLd data={docsStructuredData(page, lastModified(`content/docs/${page.path}`))} />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
      <EditOnGitHub href={`${repo}/blob/main/content/docs/${page.path}`} />
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();
  const title = docsTitle(page);
  const description = docsDescription(page);
  return {
    title,
    description,
    alternates: { canonical: page.url, types: { 'text/markdown': markdownUrl(page.url) } },
    ...social({ title: `${title} · Vex UI`, description, url: page.url, image: ogImageUrl(page.url), type: 'article' }),
  };
}
