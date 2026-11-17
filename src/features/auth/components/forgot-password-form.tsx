'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { MailCheck } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowBackIcon, MailIcon } from '@/components/icons';
import { FormField } from '@/components/shared/form-field';
import { AuthButton } from '@/components/ui/auth-button';
import { TextField } from '@/components/ui/text-field';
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

  const isArabic = isRtl(locale);
  const backLink = (
    <Link
      href={`/${app}/login`}
      className="inline-flex items-center gap-2 text-[13px] leading-5 text-auth-secondary transition-colors hover:text-auth-heading-doctor"
    >
      <ArrowBackIcon className={`size-4 ${!isArabic ? 'rotate-180' : ''}`} />
      <span>{t('back')}</span>
    </Link>
  );

  // Derived success state (not designed in Figma)
  if (sentTo) {
    return (
      <div className="space-y-6 text-center" role="status">
        <span
          aria-hidden
          className="mx-auto grid size-12 place-items-center rounded-full bg-[#D9F7EA] text-[#0B6B4B] dark:bg-success-soft dark:text-success"
        >
          <MailCheck className="size-6" />
        </span>
        <h1 className="text-2xl font-bold leading-8 text-auth-heading-doctor">{t('sentTitle')}</h1>
        <p className="text-sm leading-[22px] text-auth-secondary">
          {t('sentText', { email: sentTo })}
        </p>
        <div className="pt-2">{backLink}</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-auth-heading-doctor">
      <div>{backLink}</div>
      <header className="space-y-2">
        <h1 className="text-2xl font-bold leading-8 text-auth-heading-doctor">{t('title')}</h1>
        <p className="text-sm leading-[22px] text-auth-secondary">{t('subtitle')}</p>
      </header>
      <form
        noValidate
        className="space-y-6 pt-2"
        onSubmit={handleSubmit((v) =>
          request.mutate(v.email, { onSuccess: () => setSentTo(v.email) }),
        )}
      >
        <FormField
          label={t('email')}
          labelClassName="text-[13px] font-normal leading-5 text-auth-label"
          error={errors.email?.message ? tv(errors.email.message as never) : undefined}
        >
          {(p) => (
            <TextField
              {...p}
              {...register('email')}
              variant="doctorOutline"
              type="email"
              autoComplete="email"
              placeholder={t('emailPlaceholder')}
              leading={<MailIcon className="size-4" />}
            />
          )}
        </FormField>
        <FormError error={request.error} />
        <AuthButton variant="forgot" pending={request.isPending}>
          {t('submit')}
        </AuthButton>
      </form>
    </div>
  );
}
