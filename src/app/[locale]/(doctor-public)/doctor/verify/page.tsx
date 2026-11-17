import { LanguageSwitcher } from '@/components/shared/language-switcher';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { VerifyOtpForm, type OtpMethod } from '@/features/auth/components/verify-otp-form';
import { safeNext } from '@/lib/auth/redirect';

// UI ONLY. Placeholder targets until the backend decides what to send.
const MASKED: Record<OtpMethod, string> = { phone: '+20 1** *** **90', email: 'd***@clinic.com' };

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ method?: string; next?: string }>;
}) {
  const { method, next } = await searchParams;
  const m: OtpMethod = method === 'email' ? 'email' : 'phone';
  return (
    <main className="relative grid min-h-dvh place-items-center p-4">
      <div className="absolute end-4 top-4 flex gap-1">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-card sm:p-8">
        <VerifyOtpForm method={m} target={MASKED[m]} next={safeNext(next, 'doctor')} />
      </div>
    </main>
  );
}
