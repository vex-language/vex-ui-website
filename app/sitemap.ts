import type { MetadataRoute } from 'next';
import { blog, source } from '@/lib/source';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/blog', ...source.getPages().map((p) => p.url), ...blog.getPages().map((p) => p.url)];
  return [...new Set(pages)].map((path) => ({ url: path === '/' ? siteUrl : `${siteUrl}${path}` }));
}
