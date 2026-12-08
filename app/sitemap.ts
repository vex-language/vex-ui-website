import type { MetadataRoute } from 'next';
import { posts } from '@/components/home/sections';
import { blog, source } from '@/lib/source';
import { lastModified } from '@/lib/git';
import { absolute, isoDate } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const published = new Map(posts.map((p) => [`/blog/${p.slug}`, isoDate(p.date)]));
  return [
    { url: absolute('/') },
    { url: absolute('/blog'), lastModified: [...published.values()].sort().at(-1) },
    ...source.getPages().map((page) => ({ url: absolute(page.url), lastModified: lastModified(`content/docs/${page.path}`) })),
    ...blog.getPages().map((page) => ({ url: absolute(page.url), lastModified: published.get(page.url) })),
  ];
}
