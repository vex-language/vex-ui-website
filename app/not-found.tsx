import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ArrowLink, ButtonLink } from '@/components/home/ui';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none mx-auto max-w-[880px] px-4 py-20 md:px-0 md:py-24">
        <p className="text-[11px] font-semibold tracking-[0.08em] text-faint uppercase">404</p>
        <h1 className="mt-3 font-display text-5xl font-light tracking-tight">Page not found</h1>
        <p className="mt-4 text-lg text-muted">The page you asked for doesn't exist or has moved. Try the documentation or search it from the top bar.</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href="/docs" primary>
            Read the docs
          </ButtonLink>
          <ButtonLink href="/">Home</ButtonLink>
        </div>
        <ul className="mt-14 flex flex-col gap-4 border-t border-line pt-8">
          <li><ArrowLink href="/docs/get-started/install">Install Vex UI</ArrowLink></li>
          <li><ArrowLink href="/docs/api">API reference</ArrowLink></li>
          <li><ArrowLink href="/blog">Blog</ArrowLink></li>
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
