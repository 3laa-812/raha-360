import { CenteredCardLayout } from '@/components/ui/auth-layouts-v2';
import { VerifyOtpForm, type OtpMethod } from '@/features/auth/components/verify-otp-form';
import { safeNext } from '@/lib/auth/redirect';

// UI ONLY. Placeholder targets until the backend decides what to send.
const MASKED: Record<OtpMethod, string> = {
  phone: '+20 1** *** **90',
  email: 'example@clinic.com',
};

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ method?: string; next?: string }>;
}) {
  const { method, next } = await searchParams;
  const m: OtpMethod = method === 'email' ? 'email' : 'phone';
  return (
    <CenteredCardLayout kind="otp">
      <VerifyOtpForm method={m} target={MASKED[m]} next={safeNext(next, 'doctor')} />
    </CenteredCardLayout>
  );
}
