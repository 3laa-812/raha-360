'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Mail, MailCheck } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FormField } from '@/components/shared/form-field';
import { SubmitButton } from '@/components/shared/submit-button';
import { Input } from '@/components/ui/input';
import { Link } from '@/i18n/navigation';
import { isRtl } from '@/i18n/routing';
import type { AppKind } from '@/types/auth';
import { useForgotPassword } from '../hooks/use-auth';
import { forgotPasswordSchema, type ForgotPasswordValues } from '../schemas';
import { FormError } from './form-error';

export function ForgotPasswordForm({ app }: { app: AppKind }) {
  const t = useTranslations('auth.forgot');
  const tv = useTranslations('validation');
  const locale = useLocale();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const request = useForgotPassword(app);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema) });

  const Back = isRtl(locale) ? ArrowRight : ArrowLeft;
  const backLink = (
    <Link
      href={`/${app}/login`}
      className="inline-flex items-center gap-1.5 text-sm text-foreground-secondary hover:text-foreground"
    >
      <Back aria-hidden className="size-4" />
      {t('back')}
    </Link>
  );

  if (sentTo) {
    return (
      <div className="space-y-6 text-center" role="status">
        <span
          aria-hidden
          className="mx-auto grid size-12 place-items-center rounded-full bg-success-soft text-success"
        >
          <MailCheck className="size-6" />
        </span>
        <h1 className="text-xl font-bold">{t('sentTitle')}</h1>
        <p className="text-foreground-secondary">{t('sentText', { email: sentTo })}</p>
        {backLink}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {backLink}
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{t('title')}</h1>
        <p className="text-foreground-secondary">{t('subtitle')}</p>
      </header>
      <form
        noValidate
        className="space-y-5"
        onSubmit={handleSubmit((v) =>
          request.mutate(v.email, { onSuccess: () => setSentTo(v.email) }),
        )}
      >
        <FormField
          label={t('email')}
          error={errors.email?.message ? tv(errors.email.message as never) : undefined}
        >
          {(p) => (
            <Input
              {...p}
              {...register('email')}
              type="email"
              autoComplete="email"
              placeholder={t('emailPlaceholder')}
              icon={<Mail className="size-4" />}
            />
          )}
        </FormField>
        <FormError error={request.error} />
        <SubmitButton pending={request.isPending}>{t('submit')}</SubmitButton>
      </form>
    </div>
  );
}
