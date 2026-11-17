'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { FormField } from '@/components/shared/form-field';
import { PasswordInput } from '@/components/shared/password-input';
import { SubmitButton } from '@/components/shared/submit-button';
import { Input } from '@/components/ui/input';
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
      <FormField label={t('adminLogin.email')} error={err(errors.email?.message)}>
        {(p) => (
          <Input
            {...p}
            {...register('email')}
            type="email"
            autoComplete="username"
            placeholder={t('adminLogin.emailPlaceholder')}
            icon={<Mail className="size-4" />}
          />
        )}
      </FormField>

      <div className="space-y-2">
        <FormField label={t('adminLogin.password')} error={err(errors.password?.message)}>
          {(p) => (
            <PasswordInput {...p} {...register('password')} autoComplete="current-password" />
          )}
        </FormField>
        <Link
          href="/admin/forgot-password"
          className="inline-block text-sm text-primary-text hover:underline"
        >
          {t('forgotLink')}
        </Link>
      </div>

      <FormError error={login.error} />
      <SubmitButton pending={login.isPending}>{t('submit')}</SubmitButton>
    </form>
  );
}
