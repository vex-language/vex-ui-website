'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { track, trackBeforeLeaving } from '@/lib/analytics';

const getStarted = /^(get started|install the sdk)$/i;

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const textOf = (el: Element) => (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 100);

/// Reports the click on [target] when it is an outbound link, a get-started link or a code block copy button.
function onClick(e: MouseEvent, target: Element) {
  const copy = target.closest('figure.shiki button');
  if (copy) {
    const lang = copy.closest('figure')?.querySelector('pre code')?.className.match(/language-(\S+)/)?.[1];
    track('code_copied', { page: location.pathname, lang: lang ?? 'text' });
    return;
  }
  const link = target.closest('a[href]') as HTMLAnchorElement | null;
  if (!link) return;
  const url = new URL(link.href, location.href);
  const label = textOf(link);
  if (/^https?:$/.test(url.protocol) && url.origin !== location.origin) {
    const sameTab = !link.target || link.target === '_self';
    const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;
    if (sameTab && plain) {
      e.preventDefault();
      void trackBeforeLeaving('outbound_click', { url: url.href, label }, () => location.assign(url.href));
    } else track('outbound_click', { url: url.href, label });
  } else if (url.origin === location.origin && url.pathname.startsWith('/docs/get-started') && getStarted.test(label)) {
    const landmark = link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : null;
    const page = location.pathname === '/' ? 'home' : slug(location.pathname);
    track('get_started_clicked', { from: landmark ?? `${page}-${slug(label)}` });
  }
}

/// Sends a page view on every route change and reports tracked clicks anywhere on the page.
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    track('$pageview', {});
  }, [pathname]);

  useEffect(() => {
    const listener = (e: MouseEvent) => e.target instanceof Element && onClick(e, e.target);
    document.addEventListener('click', listener, { capture: true });
    return () => document.removeEventListener('click', listener, { capture: true });
  }, []);

  return null;
}
