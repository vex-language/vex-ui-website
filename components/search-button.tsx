'use client';
import { Search } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';

/// Opens the docs search dialog.
export function SearchButton() {
  const { setOpenSearch } = useSearchContext();
  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className="hidden items-center gap-2.5 rounded-[10px] border border-line bg-chip py-2 pr-2.5 pl-3 text-[13px] text-faint transition-colors hover:text-muted md:flex"
    >
      <Search className="size-[15px]" />
      <span className="w-24 text-left">Search docs</span>
      <kbd className="rounded-[5px] bg-line px-1.5 py-0.5 font-sans text-[11px] font-medium text-muted">⌘K</kbd>
    </button>
  );
}
