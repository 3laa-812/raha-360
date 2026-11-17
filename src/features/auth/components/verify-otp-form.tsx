'use client';

import { Mail, Smartphone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { OtpInput } from '@/components/shared/otp-input';
import { Button } from '@/components/ui/button';
import { useCountdown } from '@/hooks/use-countdown';
import { useRouter } from '@/i18n/navigation';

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
  const Icon = method === 'phone' ? Smartphone : Mail;

  return (
    <form
      noValidate
      className="space-y-6 text-center"
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        if (code.length === length) router.replace(next);
      }}
    >
      <span
        aria-hidden
        className="mx-auto grid size-14 place-items-center rounded-full bg-primary-soft text-primary-text"
      >
        <Icon className="size-6" />
      </span>
      <header className="space-y-1.5">
        <h1 className="text-xl font-bold">
          {method === 'phone' ? t('phoneTitle') : t('emailTitle')}
        </h1>
        <p className="text-sm text-foreground-secondary">
          {t('sentTo')}{' '}
          <bdi dir="ltr" className="font-medium text-foreground">
            {target}
          </bdi>
        </p>
      </header>

      <OtpInput
        length={length}
        value={code}
        onChange={setCode}
        label={t('codeLabel')}
        invalid={incomplete}
      />
      {incomplete && (
        <p role="alert" className="text-xs text-danger">
          {tv('otpIncomplete')}
        </p>
      )}

      <p className="text-sm text-foreground-secondary">
        {t('didntGet')}{' '}
        <button
          type="button"
          disabled={timer.left > 0}
          onClick={timer.restart}
          className="font-medium text-primary-text hover:underline disabled:cursor-not-allowed disabled:text-foreground-muted disabled:no-underline"
        >
          {t('resend')}
        </button>
        {timer.left > 0 && (
          <span className="mt-1 block tabular-nums text-foreground-muted" dir="ltr" aria-live="off">
            {timer.label}
          </span>
        )}
      </p>

      <Button type="submit" size="lg" className="w-full">
        {t('next')}
      </Button>
    </form>
  );
}
