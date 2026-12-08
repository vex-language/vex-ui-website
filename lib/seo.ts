import type { Metadata } from 'next';
import type { InferPageType } from 'fumadocs-core/source';
import { getBreadcrumbItems } from 'fumadocs-core/breadcrumb';
import { blog, source } from '@/lib/source';
import { siteName, siteUrl } from '@/lib/site';
import { githubOrg } from '@/lib/links';

type DocsPage = InferPageType<typeof source>;
type BlogPage = InferPageType<typeof blog>;

export const absolute = (path: string) => (path === '/' ? siteUrl : `${siteUrl}${path}`);

export const publisher = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'Vex',
  url: 'https://vexlang.org',
  logo: `${siteUrl}/apple-touch-icon.png`,
  sameAs: [githubOrg],
};

/// Open Graph and Twitter tags for one page. Next.js replaces these objects
/// wholesale, so every page that sets them repeats the shared fields.
export function social(opts: {
  title: string;
  description?: string;
  url: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = opts.image ?? '/og.png';
  return {
    openGraph: {
      type: opts.type ?? 'website',
      siteName,
      url: opts.url,
      title: opts.title,
      description: opts.description,
      images: [{ url: image, width: 1200, height: 630, alt: opts.title }],
      ...(opts.publishedTime && { publishedTime: opts.publishedTime }),
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: [image] },
  };
}

/// The Markdown copy of a docs or blog page, as served by firebase.json.
export const markdownUrl = (url: string) => `${url}.md`;

/// The OG image generated for a page by app/og.
export const ogImageUrl = (url: string) => `/og${url}/image.png`;

function trail(page: DocsPage) {
  return getBreadcrumbItems(page.url, source.getPageTree(), { includePage: false, includeRoot: true }).filter(
    (item): item is { name: string; url?: string } => typeof item.name === 'string',
  );
}

/// The top-level sidebar folder a docs page sits in, such as "API reference".
export const docsSection = (page: DocsPage) => trail(page)[0]?.name;

export const isApiPage = (page: DocsPage) => page.slugs[0] === 'api' && page.slugs.length > 1;

/// The title used in <title> and social tags. API pages say so, which also
/// keeps names such as "Environment" distinct from the guide of that name.
export function docsTitle(page: DocsPage) {
  if (page.url === '/docs') return 'Documentation';
  return isApiPage(page) ? `${page.data.title} · API reference` : page.data.title;
}

/// API descriptions are one short sentence on the page; the meta description
/// adds what the page is so search results read well on their own.
export function docsDescription(page: DocsPage) {
  const desc = page.data.description ?? '';
  if (!isApiPage(page)) return desc;
  return `${desc} Vex UI API reference for native iOS and Android apps.`.trim();
}

function breadcrumbList(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.url),
    })),
  };
}

export function docsStructuredData(page: DocsPage, modified?: string) {
  const folders = trail(page).filter((t): t is { name: string; url: string } => !!t.url && t.url !== page.url);
  const crumbs = [{ name: 'Docs', url: '/docs' }, ...folders];
  if (page.url !== '/docs') crumbs.push({ name: page.data.title, url: page.url });
  const url = absolute(page.url);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: page.data.title,
        description: docsDescription(page),
        url,
        mainEntityOfPage: url,
        image: absolute(ogImageUrl(page.url)),
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: siteName, url: siteUrl },
        about: { '@type': 'SoftwareApplication', '@id': `${siteUrl}/#software`, name: siteName },
        ...(docsSection(page) && { articleSection: docsSection(page) }),
        ...(modified && { dateModified: modified }),
        author: publisher,
        publisher,
      },
      breadcrumbList(crumbs),
    ],
  };
}

export function blogStructuredData(page: BlogPage, published: string) {
  const url = absolute(page.url);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: page.data.title,
        description: page.data.description,
        url,
        mainEntityOfPage: url,
        image: absolute(ogImageUrl(page.url)),
        inLanguage: 'en',
        datePublished: published,
        author: publisher,
        publisher,
      },
      breadcrumbList([
        { name: 'Blog', url: '/blog' },
        { name: page.data.title, url: page.url },
      ]),
    ],
  };
}

/// "18 Nov 2026" as "2026-11-18".
export function isoDate(date: string) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [d, m, y] = date.split(' ');
  return `${y}-${String(months.indexOf(m) + 1).padStart(2, '0')}-${d.padStart(2, '0')}`;
}
