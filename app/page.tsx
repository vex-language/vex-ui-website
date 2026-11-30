import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Community, Ecosystem, GetStartedBand, Hero, LatestNews, Pillars, Platforms, ProductionReady, Showcase, Workflow } from '@/components/home/sections';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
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
