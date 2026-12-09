'use client';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { useStaticSearch } from 'fumadocs-core/search/client';
import { useEffect } from 'react';
import { track } from '@/lib/analytics';

/// The search dialog, backed by the index built at export time.
export default function StaticSearchDialog(props: SharedProps) {
  const search = useStaticSearch();
  const { data } = search;

  useEffect(() => {
    const query = data?.query.trim();
    if (!data || !query) return;
    const results = data.items.length;
    const timer = setTimeout(() => track('docs_search', { query, results }), 1000);
    return () => clearTimeout(timer);
  }, [data]);

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList />
      </SearchDialogContent>
    </SearchDialog>
  );
}
