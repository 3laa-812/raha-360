'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { ArrowIcon, LockIcon, MailIcon } from '@/components/icons';
import { FormField } from '@/components/shared/form-field';
import { PasswordInput } from '@/components/shared/password-input';
import { AuthButton } from '@/components/ui/auth-button';
import { TextField } from '@/components/ui/text-field';
import { Link, useRouter } from '@/i18n/navigation';
import { useAdminLogin } from '../hooks/use-auth';
import { adminLoginSchema, type AdminLoginValues } from '../schemas';
import { FormError } from './form-error';

export function AdminLoginForm({ next }: { next: string }) {
  const t = useTranslations('auth');
  const tv = useTranslations('validation');
  const router = useRouter();
  const login = useAdminLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminLoginValues>({ resolver: zodResolver(adminLoginSchema) });

  const err = (m?: string) => (m ? tv(m as never) : undefined);

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={handleSubmit((v) => login.mutate(v, { onSuccess: () => router.replace(next) }))}
    >
      <FormField
        label={t('adminLogin.email')}
        labelClassName="text-[13px] font-bold leading-[18px] text-auth-heading-admin"
        error={err(errors.email?.message)}
      >
        {(p) => (
          <TextField
            {...p}
            {...register('email')}
            variant="admin"
            type="email"
            autoComplete="username"
            placeholder={t('adminLogin.emailPlaceholder')}
            leading={<MailIcon className="h-[13.33px] w-[16.67px]" />}
          />
        )}
      </FormField>

      <div className="space-y-1">
        <FormField
          label={t('adminLogin.password')}
          labelClassName="text-[13px] font-bold leading-[18px] text-auth-heading-admin"
          error={err(errors.password?.message)}
        >
          {(p) => (
            <PasswordInput
              {...p}
              {...register('password')}
              variant="admin"
              autoComplete="current-password"
              placeholder="••••••••"
              leading={<LockIcon className="size-[13.33px]" />}
            />
          )}
        </FormField>
        <div className="pt-1 text-end">
          <Link
            href="/admin/forgot-password"
            className="text-[13px] font-semibold leading-[18px] text-auth-accent hover:underline"
          >
            {t('forgotLink')}
          </Link>
        </div>
      </div>

      <FormError error={login.error} />
      <div className="pt-2">
        <AuthButton
          variant="admin"
          pending={login.isPending}
          icon={<ArrowIcon className="size-3" />}
        >
          {t('submit')}
        </AuthButton>
      </div>
    </form>
  );
}
