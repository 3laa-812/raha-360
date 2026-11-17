'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { FormField } from '@/components/shared/form-field';
import { PasswordInput } from '@/components/shared/password-input';
import { SubmitButton } from '@/components/shared/submit-button';
import { useRouter } from '@/i18n/navigation';
import { useResetAdminPassword } from '../hooks/use-auth';
import { resetPasswordSchema, type ResetPasswordValues } from '../schemas';
import { FormError } from './form-error';
import { PasswordRules } from './password-rules';

export function ResetPasswordForm() {
  const t = useTranslations('auth.reset');
  const tv = useTranslations('validation');
  const router = useRouter();
  const reset = useResetAdminPassword();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordValues>({ resolver: zodResolver(resetPasswordSchema) });

  const err = (m?: string) => (m ? tv(m as never) : undefined);

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={handleSubmit((v) =>
        reset.mutate(
          { currentPassword: v.currentPassword, newPassword: v.newPassword },
          { onSuccess: () => router.replace('/admin') },
        ),
      )}
    >
      <FormField label={t('current')} error={err(errors.currentPassword?.message)}>
        {(p) => (
          <PasswordInput {...p} {...register('currentPassword')} autoComplete="current-password" />
        )}
      </FormField>
      <FormField label={t('new')} error={err(errors.newPassword?.message)}>
        {(p) => <PasswordInput {...p} {...register('newPassword')} autoComplete="new-password" />}
      </FormField>
      <FormField label={t('confirm')} error={err(errors.confirmPassword?.message)}>
        {(p) => (
          <PasswordInput {...p} {...register('confirmPassword')} autoComplete="new-password" />
        )}
      </FormField>

      <PasswordRules value={watch('newPassword') ?? ''} />

      <FormError error={reset.error} />
      <SubmitButton pending={reset.isPending}>{t('submit')}</SubmitButton>
    </form>
  );
}
