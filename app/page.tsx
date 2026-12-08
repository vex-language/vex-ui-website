import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { siteDescription, siteName, siteTagline, siteUrl } from '@/lib/site';
import { publisher, social } from '@/lib/seo';
import { githubOrg } from '@/lib/links';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Community, Ecosystem, GetStartedBand, Hero, LatestNews, Pillars, Platforms, ProductionReady, Showcase, Workflow } from '@/components/home/sections';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  ...social({ title: siteTagline, description: siteDescription, url: '/' }),
};

const vex = { '@type': 'ComputerLanguage', name: 'Vex', url: 'https://vexlang.org' };

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: siteName,
      alternateName: 'Vex UI framework',
      url: siteUrl,
      description: siteDescription,
      inLanguage: 'en',
      publisher: { '@id': publisher['@id'] },
    },
    publisher,
    {
      '@type': 'SoftwareApplication',
      '@id': `${siteUrl}/#software`,
      name: siteName,
      alternateName: ['Vex UI framework', 'VexUI'],
      description: siteDescription,
      url: siteUrl,
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: 'UI framework',
      operatingSystem: 'iOS, Android',
      keywords: 'Vex, UI framework, native apps, iOS, Android, cross-platform, mobile',
      image: `${siteUrl}/og.png`,
      downloadUrl: `${siteUrl}/docs/get-started/install`,
      softwareHelp: `${siteUrl}/docs`,
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': publisher['@id'] },
    },
    {
      '@type': 'SoftwareSourceCode',
      name: siteName,
      description: siteDescription,
      url: siteUrl,
      codeRepository: `${githubOrg}/vex-ui`,
      programmingLanguage: vex,
      targetProduct: { '@id': `${siteUrl}/#software` },
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Pillars />
        <Platforms />
        <Workflow />
        <ProductionReady />
        <Ecosystem />
        <Showcase />
        <Community />
        <LatestNews />
        <GetStartedBand />
      </main>
      <SiteFooter />
    </>
  );
}
