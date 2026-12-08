import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { posts } from '@/components/home/sections';
import { blog } from '@/lib/source';
import { ogImageUrl, social } from '@/lib/seo';

const description = 'Release announcements, engineering deep dives and roadmap updates from the Vex UI team.';

export const metadata: Metadata = {
  title: 'Blog',
  description,
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/rss.xml' } },
  ...social({ title: 'Vex UI blog', description, url: '/blog', image: ogImageUrl('/blog') }),
};

export default function BlogIndex() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-[880px] px-4 py-20 md:px-0 md:py-24">
        <h1 className="font-display text-5xl font-light tracking-tight">Blog</h1>
        <p className="mt-4 text-lg text-muted">Release announcements, engineering deep dives and roadmap updates from the Vex UI team.</p>
        <ul className="mt-14 divide-y divide-line border-y border-line">
          {[...posts].reverse().map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-2 py-8">
                <p className="text-[11px] font-semibold tracking-[0.08em] text-faint uppercase">
                  {p.category} · {p.date}
                </p>
                <h2 className="font-display text-[28px] leading-9 group-hover:text-accent">{p.title}</h2>
                <p className="text-[15px] leading-6 text-muted">{blog.getPage([p.slug])?.data.description}</p>
                <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Read more <ArrowRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
