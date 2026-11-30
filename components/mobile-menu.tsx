'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { GitHubIcon } from '@/components/icons';
import { githubOrg } from '@/lib/links';

/// The navigation menu shown below the large breakpoint.
export function MobileMenu({ links }: { links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { setOpenSearch } = useSearchContext();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="rounded-[10px] p-2 text-muted transition-colors hover:bg-chip hover:text-text"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full z-40 h-[100dvh] overflow-y-auto border-t border-line bg-bg">
          <nav className="mx-auto flex max-w-[1312px] flex-col gap-1 px-4 py-4 md:px-8">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setOpenSearch(true);
              }}
              className="mb-3 flex items-center gap-2.5 rounded-[10px] border border-line bg-chip px-3 py-2.5 text-left text-[15px] text-faint"
            >
              <Search className="size-4" />
              Search docs
            </button>
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-[10px] px-3 py-3 font-display text-xl text-text transition-colors hover:bg-chip"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={githubOrg}
              className="mt-3 flex items-center gap-2.5 border-t border-line px-3 pt-5 text-[15px] font-medium text-muted hover:text-text"
            >
              <GitHubIcon className="size-[18px]" />
              GitHub
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
