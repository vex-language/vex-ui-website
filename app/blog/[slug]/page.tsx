import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { posts } from '@/components/home/sections';
import { getMDXComponents } from '@/components/mdx';
import { blog } from '@/lib/source';
import { JsonLd } from '@/components/json-ld';
import { blogStructuredData, isoDate, markdownUrl, ogImageUrl, social } from '@/lib/seo';

export default async function Post(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params;
  const page = blog.getPage([slug]);
  const post = posts.find((p) => p.slug === slug);
  if (!page || !post) notFound();

  const MDX = page.data.body;

  return (
    <>
      <JsonLd data={blogStructuredData(page, isoDate(post.date))} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-[720px] px-4 py-16 md:px-0 md:py-20">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-text">
          <ArrowLeft className="size-4" /> All posts
        </Link>
        <p className="mt-10 text-[11px] font-semibold tracking-[0.08em] text-faint uppercase">
          {post.category} · {post.date}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.15] font-light tracking-tight md:text-5xl">{page.data.title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted">{page.data.description}</p>
        <article className="prose mt-12 max-w-none">
          <MDX components={getMDXComponents()} />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const page = blog.getPage([slug]);
  const post = posts.find((p) => p.slug === slug);
  if (!page || !post) notFound();
  const { title, description } = page.data;
  return {
    title,
    description,
    alternates: { canonical: page.url, types: { 'text/markdown': markdownUrl(page.url) } },
    ...social({
      title,
      description,
      url: page.url,
      image: ogImageUrl(page.url),
      type: 'article',
      publishedTime: isoDate(post.date),
    }),
  };
}
