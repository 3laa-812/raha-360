import { ShieldCheck } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { LanguageSwitcher } from '@/components/shared/language-switcher';
import { ThemeToggle } from '@/components/shared/theme-toggle';

const Toolbar = () => (
  <div className="absolute end-4 top-4 z-10 flex gap-1">
    <LanguageSwitcher />
    <ThemeToggle />
  </div>
);

/** Doctor auth pages: form on one side, blue brand panel on the other. */
export async function AuthSplitLayout({
  panelTitle,
  panelText,
  children,
}: {
  panelTitle: string;
  panelText: string;
  children: ReactNode;
}) {
  const t = await getTranslations('common');
  return (
    <main className="grid min-h-dvh md:grid-cols-2">
      <section className="relative flex items-center justify-center p-6 sm:p-10">
        <Toolbar />
        <div className="w-full max-w-sm">{children}</div>
      </section>
      <aside className="relative hidden flex-col justify-center overflow-hidden bg-gradient-to-br from-primary to-primary-deep p-12 text-primary-foreground md:flex">
        <div
          aria-hidden
          className="absolute -end-24 -top-24 size-72 rounded-full bg-primary-foreground/10"
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -start-20 size-80 rounded-full bg-primary-foreground/5"
        />
        <div className="relative max-w-md space-y-4">
          <p className="text-3xl font-bold">{t('brand')}</p>
          <h2 className="text-2xl font-semibold">{panelTitle}</h2>
          <p className="leading-relaxed text-primary-foreground/90">{panelText}</p>
        </div>
      </aside>
    </main>
  );
}

/** Admin auth pages: one centered card. */
export function AuthCardLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative grid min-h-dvh place-items-center p-4">
      <Toolbar />
      <div className="w-full max-w-md overflow-hidden rounded-lg border border-border bg-surface shadow-card">
        <div aria-hidden className="h-1 bg-primary" />
        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </main>
  );
}

export function AuthBadgeIcon() {
  return (
    <span
      aria-hidden
      className="mx-auto grid size-12 place-items-center rounded-full bg-primary-soft text-primary-text"
    >
      <ShieldCheck className="size-6" />
    </span>
  );
}
