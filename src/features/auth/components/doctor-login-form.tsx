'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { FormField } from '@/components/shared/form-field';
import { PasswordInput } from '@/components/shared/password-input';
import { SubmitButton } from '@/components/shared/submit-button';
import { Input } from '@/components/ui/input';
import { Link, useRouter } from '@/i18n/navigation';
import { useDoctorLogin } from '../hooks/use-auth';
import { doctorLoginSchema, type DoctorLoginValues } from '../schemas';
import { FormError } from './form-error';

export function DoctorLoginForm({ next }: { next: string }) {
  const t = useTranslations('auth');
  const tv = useTranslations('validation');
  const router = useRouter();
  const login = useDoctorLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DoctorLoginValues>({ resolver: zodResolver(doctorLoginSchema) });

  const err = (m?: string) => (m ? tv(m as never) : undefined);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{t('doctorLogin.title')}</h1>
        <p className="text-foreground-secondary">{t('doctorLogin.subtitle')}</p>
      </header>

      <form
        noValidate
        className="space-y-5"
        onSubmit={handleSubmit((v) => login.mutate(v, { onSuccess: () => router.replace(next) }))}
      >
        <FormField label={t('doctorLogin.identifier')} error={err(errors.identifier?.message)}>
          {(p) => (
            <Input
              {...p}
              {...register('identifier')}
              autoComplete="username"
              placeholder={t('doctorLogin.identifierPlaceholder')}
              icon={<User className="size-4" />}
            />
          )}
        </FormField>

        <FormField
          label={t('doctorLogin.password')}
          error={err(errors.password?.message)}
          action={
            <Link
              href="/doctor/forgot-password"
              className="text-sm text-primary-text hover:underline"
            >
              {t('forgotLink')}
            </Link>
          }
        >
          {(p) => (
            <PasswordInput {...p} {...register('password')} autoComplete="current-password" />
          )}
        </FormField>

        <FormError error={login.error} />
        <SubmitButton pending={login.isPending}>{t('submit')}</SubmitButton>
      </form>

      <p className="border-t border-border pt-5 text-center text-sm text-foreground-secondary">
        {t('doctorLogin.noAccount')}{' '}
        <Link href="/doctor/apply" className="text-primary-text hover:underline">
          {t('doctorLogin.contactTeam')}
        </Link>
      </p>
    </div>
  );
}
