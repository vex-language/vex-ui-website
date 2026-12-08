import { posts } from '@/components/home/sections';
import { blog } from '@/lib/source';
import { siteUrl } from '@/lib/site';
import { isoDate } from '@/lib/seo';

export const dynamic = 'force-static';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = [...posts].reverse().flatMap((post) => {
    const page = blog.getPage([post.slug]);
    if (!page) return [];
    const url = `${siteUrl}${page.url}`;
    return `    <item>
      <title>${escape(page.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(`${isoDate(post.date)}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${escape(post.category)}</category>
      <description>${escape(page.data.description ?? '')}</description>
    </item>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Vex UI blog</title>
    <link>${siteUrl}/blog</link>
    <atom:link href="${siteUrl}/blog/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Release announcements, engineering deep dives and roadmap updates from the Vex UI team.</description>
    <language>en</language>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
