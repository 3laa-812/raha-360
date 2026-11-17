'use client';

import { Smartphone } from 'lucide-react'; // placeholder: replace with the Figma SVG (node 405:1616)
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { OtpInput } from '@/components/shared/otp-input';
import { AuthButton } from '@/components/ui/auth-button';
import { useCountdown } from '@/hooks/use-countdown';
import { useRouter } from '@/i18n/navigation';
import { cn } from '@/utils/cn';

export type OtpMethod = 'phone' | 'email';

// UI ONLY: no code is sent or verified yet. Length per the design: phone 4, email 5.
const LENGTH: Record<OtpMethod, number> = { phone: 4, email: 5 };

export function VerifyOtpForm({
  method,
  target,
  next,
}: {
  method: OtpMethod;
  target: string;
  next: string;
}) {
  const t = useTranslations('auth.verify');
  const tv = useTranslations('validation');
  const router = useRouter();
  const [code, setCode] = useState('');
  const [touched, setTouched] = useState(false);
  const timer = useCountdown(30);
  const length = LENGTH[method];
  const incomplete = touched && code.length < length;

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        if (code.length === length) router.replace(next);
      }}
    >
      <header className="flex flex-col items-center gap-2 px-6 pb-4 pt-6 text-center">
        <span
          aria-hidden
          className="bg-auth-primary/10 text-auth-primary grid size-16 place-items-center rounded-full"
        >
          <Smartphone className="h-[27.5px] w-[18.75px]" />
        </span>
        <h1 className="text-auth-heading-doctor pt-4 text-2xl font-bold leading-8">
          {method === 'phone' ? t('phoneTitle') : t('emailTitle')}
        </h1>
        <p className="text-auth-secondary flex items-center justify-center gap-1 text-sm leading-[22px]">
          {t('sentTo')}{' '}
          <bdi
            dir="ltr"
            className={cn(
              'font-medium',
              method === 'phone'
                ? 'font-numeral text-auth-heading-doctor leading-5 tracking-[-0.14px]'
                : 'text-[#818181]',
            )}
          >
            {target}
          </bdi>
        </p>
      </header>

      <div className="space-y-8 px-6 pb-6 text-center">
        <OtpInput
          length={length}
          value={code}
          onChange={setCode}
          label={t('codeLabel')}
          invalid={incomplete}
        />
        {incomplete && (
          <p role="alert" className="-mt-4 text-[13px] leading-5 text-red-600">
            {tv('otpIncomplete')}
          </p>
        )}

        <div className="space-y-2">
          <p className="text-auth-secondary text-[13px] leading-5">
            {t('didntGet')}{' '}
            {/* Figma draws the link blue while the timer runs, so it is aria-disabled, not greyed out */}
            <button
              type="button"
              aria-disabled={timer.left > 0}
              onClick={() => timer.left === 0 && timer.restart()}
              className="text-auth-primary font-medium hover:underline aria-disabled:cursor-not-allowed aria-disabled:no-underline"
            >
              {t('resend')}
            </button>
          </p>
          {timer.left > 0 && (
            <p
              dir="ltr"
              className="font-numeral text-auth-placeholder-light text-sm font-medium tabular-nums leading-5"
            >
              {timer.label}
            </p>
          )}
        </div>

        <AuthButton variant="otp">{t('next')}</AuthButton>
      </div>
    </form>
  );
}
