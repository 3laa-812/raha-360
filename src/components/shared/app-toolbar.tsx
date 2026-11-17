'use client';

import { LanguageSwitcher } from './language-switcher';
import { ThemeToggle } from './theme-toggle';

export function AppToolbar() {
  return (
    <div
      role="region"
      aria-label="System preferences"
      className="fixed end-4 top-4 z-50 flex items-center gap-1 rounded-full border border-border/80 bg-surface/90 p-1 shadow-sm backdrop-blur-md"
    >
      <LanguageSwitcher />
      <span className="h-4 w-px bg-border" aria-hidden />
      <ThemeToggle />
    </div>
  );
}
