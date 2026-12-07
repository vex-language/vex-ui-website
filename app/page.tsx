import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { siteDescription, siteUrl } from '@/lib/site';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Community, Ecosystem, GetStartedBand, Hero, LatestNews, Pillars, Platforms, ProductionReady, Showcase, Workflow } from '@/components/home/sections';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'Vex UI', url: siteUrl, description: siteDescription },
    {
      '@type': 'SoftwareSourceCode',
      name: 'Vex UI',
      description: siteDescription,
      url: siteUrl,
      codeRepository: 'https://github.com/vex-language/vex-ui',
      programmingLanguage: { '@type': 'ComputerLanguage', name: 'Vex', url: 'https://vexlang.org' },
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
