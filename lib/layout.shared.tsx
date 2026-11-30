import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Lockup } from '@/components/lockup';
import { githubOrg } from './links';

/// Returns the options shared by the docs and blog layouts.
export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <Lockup className="h-[26px] w-auto text-fd-foreground" /> },
    themeSwitch: { mode: 'light-dark-system' },
    githubUrl: `${githubOrg}/vex-ui`,
    links: [
      { text: 'Docs', url: '/docs', active: 'url' },
      { text: 'API', url: '/docs/api', active: 'nested-url' },
      { text: 'Showcase', url: '/#showcase' },
      { text: 'Blog', url: '/blog', active: 'nested-url' },
    ],
  };
}
