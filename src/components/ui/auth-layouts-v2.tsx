import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

/**
 * Doctor login: 40% form panel + 60% gradient hero. In Arabic the form is on the right;
 * in English the layout mirrors. The form comes first in the DOM, so `dir` flips it for free.
 */
export function SplitHeroLayout({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh bg-auth-bg-login lg:grid-cols-[40fr_60fr]">
      <section className="flex items-center justify-center bg-white px-6 py-10 dark:bg-surface lg:px-[60.8px] lg:shadow-[0_0_20px_rgba(0,0,0,0.05)]">
        <div className="w-full max-w-[400px]">{children}</div>
      </section>
      <aside className="relative hidden items-center overflow-hidden bg-[linear-gradient(135.36deg,rgb(var(--auth-primary))_0%,rgb(var(--auth-primary-deep))_100%)] px-16 py-12 text-white lg:flex xl:px-[123.2px]">
        <div className="max-w-[512px]">{hero}</div>
      </aside>
    </main>
  );
}

/** Forgot password: two equal halves, white form panel and a light illustration panel. */
export function SplitIllustrationLayout({
  panel,
  children,
}: {
  panel: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <section className="flex items-center justify-center bg-white px-6 py-10 dark:bg-surface lg:px-[120px]">
        <div className="w-full max-w-[400px]">{children}</div>
      </section>
      <aside className="relative hidden items-center justify-center overflow-hidden bg-auth-bg-forgot-panel p-6 lg:flex">
        {panel}
      </aside>
    </main>
  );
}

const card = cva('w-full overflow-hidden rounded-xl border bg-white dark:bg-surface', {
  variants: {
    kind: {
      otp: 'max-w-[480px] border-auth-border-doctor shadow-[0_2px_12px_rgba(0,0,0,0.06)]',
      adminLogin: 'max-w-[611px] border-auth-border-admin shadow-[0_1px_2px_rgba(0,0,0,0.05)]',
      reset: 'max-w-[448px] border-auth-border-admin shadow-[0_1px_1px_rgba(0,0,0,0.05)]',
    },
  },
});
const page = cva('grid min-h-dvh place-items-center', {
  variants: {
    kind: {
      otp: 'bg-auth-bg-otp p-6',
      adminLogin: 'bg-auth-bg-admin p-4',
      reset: 'bg-auth-bg-reset p-4',
    },
  },
});

/** OTP, admin login and password reset: one centred card with a per-screen width, fill and shadow. */
export function CenteredCardLayout({
  kind,
  className,
  children,
}: {
  kind: 'otp' | 'adminLogin' | 'reset';
  className?: string;
  children: ReactNode;
}) {
  return (
    <main className={page({ kind })}>
      <div className={cn(card({ kind }), className)}>{children}</div>
    </main>
  );
}
