import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { Lockup } from '@/components/lockup';
import { ThemeToggle } from '@/components/theme-toggle';
import { GitHubIcon } from '@/components/icons';
import { githubOrg, roadmap } from '@/lib/links';

const links = [
  { label: 'Docs', href: '/docs' },
  { label: 'API', href: '/docs/api' },
  { label: 'Showcase', href: '/#showcase' },
  { label: 'Packages', href: '/docs/platform/packages' },
  { label: 'Blog', href: '/blog' },
];

/// The announcement bar and top navigation shared by the marketing pages.
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      <a
        href={roadmap}
        className="flex items-center justify-center gap-2 bg-ember px-4 py-2.5 text-center text-[13px] font-medium text-white"
      >
        Vex UI is in preview. See what is coming in the 1.0 roadmap
        <ArrowRight className="size-3.5" />
      </a>
      <nav className="border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1312px] items-center justify-between gap-6 px-4 md:px-8">
          <div className="flex items-center gap-11">
            <Link href="/" aria-label="Vex UI home" className="text-text">
              <Lockup className="h-[30px] w-auto" />
            </Link>
            <ul className="hidden items-center gap-7 lg:flex">
              {links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm font-medium text-muted transition-colors hover:text-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <Link
              href="/docs"
              className="hidden items-center gap-2.5 rounded-[10px] border border-line bg-chip py-2 pr-2.5 pl-3 text-[13px] text-faint transition-colors hover:text-muted md:flex"
            >
              <Search className="size-[15px]" />
              <span className="w-24">Search docs</span>
              <kbd className="rounded-[5px] bg-line px-1.5 py-0.5 font-sans text-[11px] font-medium text-muted">⌘K</kbd>
            </Link>
            <ThemeToggle />
            <a href={githubOrg} aria-label="GitHub" className="rounded-[10px] p-2 text-muted transition-colors hover:bg-chip hover:text-text">
              <GitHubIcon className="size-[18px]" />
            </a>
            <Link
              href="/docs/get-started/install"
              className="rounded-[10px] bg-ember px-4 py-[9px] text-sm font-semibold text-white transition-colors hover:bg-ember/90 active:bg-rust"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
