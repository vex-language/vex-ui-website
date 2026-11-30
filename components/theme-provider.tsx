'use client';
import { RootProvider } from 'fumadocs-ui/provider/next';
import SearchDialog from '@/components/search';

/// Provides the theme, following the system setting by default, and the docs search dialog.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <RootProvider search={{ SearchDialog }} theme={{ defaultTheme: 'system', enableSystem: true, disableTransitionOnChange: true }}>
      {children}
    </RootProvider>
  );
}
