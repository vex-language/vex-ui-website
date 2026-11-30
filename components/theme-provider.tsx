'use client';

import { ThemeProvider as NextThemes } from 'next-themes';

/// Follows the system theme and remembers the visitor's choice.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}
