import Link from 'next/link';
import { Lockup } from '@/components/lockup';
import { GitHubIcon } from '@/components/icons';
import { githubOrg, releases, roadmap, vexSite } from '@/lib/links';

const columns = [
  {
    title: 'Development',
    links: [
      ['Overview', '/docs'],
      ['iOS', '/docs/get-started/run-on-ios'],
      ['Android', '/docs/get-started/run-on-android'],
      ['Install', '/docs/get-started/install'],
    ],
  },
  {
    title: 'Learn',
    links: [
      ['Get started', '/docs/get-started/first-app'],
      ['Guides', '/docs/ui/views'],
      ['API reference', '/docs/api'],
      ['CLI', '/docs/reference/cli'],
    ],
  },
  {
    title: 'Ecosystem',
    links: [
      ['Packages', '/docs/packages'],
      ['Showcase', '/#showcase'],
      ['Community', githubOrg],
      ['Blog', '/blog'],
    ],
  },
  {
    title: 'About',
    links: [
      ['Roadmap', roadmap],
      ['Brand', `${vexSite}/brand`],
      ['Vex language', vexSite],
      ['GitHub', githubOrg],
    ],
  },
];

/// The site footer with release updates, link columns and the licence line.
export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-[1200px] px-4 pt-16 pb-10 md:px-0">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-14 md:flex-row md:items-center">
          <div>
            <p className="font-display text-[26px]">Stay up to date</p>
            <p className="mt-1.5 text-[15px] text-muted">Release notes for every Vex UI version, as soon as it ships.</p>
          </div>
          <a
            href={releases}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-ember-deep px-[22px] py-[13px] text-[15px] font-semibold text-white transition-colors hover:bg-ember-deep/90 md:self-auto"
          >
            <GitHubIcon className="size-4" />
            Watch releases
          </a>
        </div>
        <div className="flex flex-col justify-between gap-12 py-14 lg:flex-row">
          <div className="flex flex-col gap-4">
            <Lockup className="h-[30px] w-auto self-start text-text" />
            <p className="text-sm leading-[22px] text-muted">
              Native apps for iOS and Android,
              <br />
              from one codebase.
            </p>
            <a href={githubOrg} aria-label="GitHub" className="self-start rounded-[10px] border border-line p-[9px] text-muted hover:text-text">
              <GitHubIcon className="size-[18px]" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 sm:gap-[72px]">
            {columns.map((c) => (
              <div key={c.title}>
                <h2 className="mb-3 text-sm font-semibold">{c.title}</h2>
                <ul className="grid gap-3">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-sm text-muted transition-colors hover:text-text">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-[13px] text-faint">
          <span>© 2026 The Vex authors. Licensed under MIT or Apache 2.0.</span>
          <span>Vex UI 1.0 preview</span>
        </div>
      </div>
    </footer>
  );
}
