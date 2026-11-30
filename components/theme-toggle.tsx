'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

/// Switches between the light and dark themes.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="rounded-[10px] p-2 text-muted transition-colors hover:bg-chip hover:text-text"
    >
      <Sun className="hidden size-[18px] dark:block" />
      <Moon className="size-[18px] dark:hidden" />
    </button>
  );
}
