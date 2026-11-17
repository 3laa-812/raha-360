'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { ArrowIcon } from '@/components/icons';
import { FormField } from '@/components/shared/form-field';
import { PasswordInput } from '@/components/shared/password-input';
import { AuthButton } from '@/components/ui/auth-button';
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
      className="space-y-4"
      onSubmit={handleSubmit((v) =>
        reset.mutate(
          { currentPassword: v.currentPassword, newPassword: v.newPassword },
          { onSuccess: () => router.replace('/admin') },
        ),
      )}
    >
      <FormField
        label={t('current')}
        labelClassName="text-[13px] font-bold leading-[18px] text-auth-heading-admin"
        error={err(errors.currentPassword?.message)}
      >
        {(p) => (
          <PasswordInput
            {...p}
            {...register('currentPassword')}
            variant="reset"
            autoComplete="current-password"
            placeholder="••••••••"
          />
        )}
      </FormField>

      <FormField
        label={t('new')}
        labelClassName="text-[13px] font-bold leading-[18px] text-auth-heading-admin"
        error={err(errors.newPassword?.message)}
      >
        {(p) => (
          <PasswordInput
            {...p}
            {...register('newPassword')}
            variant="reset"
            autoComplete="new-password"
            placeholder="••••••••"
          />
        )}
      </FormField>

      <FormField
        label={t('confirm')}
        labelClassName="text-[13px] font-bold leading-[18px] text-auth-heading-admin"
        error={err(errors.confirmPassword?.message)}
      >
        {(p) => (
          <PasswordInput
            {...p}
            {...register('confirmPassword')}
            variant="reset"
            autoComplete="new-password"
            placeholder="••••••••"
          />
        )}
      </FormField>

      <div className="pt-2">
        <PasswordRules value={watch('newPassword') ?? ''} />
      </div>

      <FormError error={reset.error} />

      <div className="pt-4">
        <AuthButton
          type="submit"
          variant="reset"
          pending={reset.isPending}
          icon={<ArrowIcon className="size-[13.33px] rtl:rotate-180" />}
        >
          {t('submit')}
        </AuthButton>
      </div>
    </form>
  );
}
