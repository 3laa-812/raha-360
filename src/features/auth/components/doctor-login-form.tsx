'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { ArrowIcon, LockIcon, UserIcon } from '@/components/icons';
import { FormField } from '@/components/shared/form-field';
import { PasswordInput } from '@/components/shared/password-input';
import { AuthButton } from '@/components/ui/auth-button';
import { TextField } from '@/components/ui/text-field';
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
    <div className="space-y-8 text-auth-heading-doctor">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold leading-8 text-auth-heading-doctor">
          {t('doctorLogin.title')}
        </h1>
        <p className="text-base leading-6 text-auth-secondary">{t('doctorLogin.subtitle')}</p>
      </header>

      <form
        noValidate
        className="space-y-6"
        onSubmit={handleSubmit((v) => login.mutate(v, { onSuccess: () => router.replace(next) }))}
      >
        <FormField
          label={t('doctorLogin.identifier')}
          error={err(errors.identifier?.message)}
          labelClassName="text-base font-medium leading-6 text-auth-label"
        >
          {(p) => (
            <TextField
              {...p}
              {...register('identifier')}
              variant="doctorFilled"
              autoComplete="username"
              placeholder={t('doctorLogin.identifierPlaceholder')}
              leading={<UserIcon className="size-[13.33px]" />}
            />
          )}
        </FormField>

        <FormField
          label={t('doctorLogin.password')}
          error={err(errors.password?.message)}
          labelClassName="text-base font-medium leading-6 text-auth-label"
          action={
            <Link
              href="/doctor/forgot-password"
              className="text-base leading-6 text-auth-primary hover:underline"
            >
              {t('forgotLink')}
            </Link>
          }
        >
          {(p) => (
            <PasswordInput
              {...p}
              {...register('password')}
              variant="doctorFilled"
              autoComplete="current-password"
              placeholder="••••••••"
              leading={<LockIcon className="size-[13.33px]" />}
            />
          )}
        </FormField>

        <FormError error={login.error} />
        <AuthButton
          variant="login"
          pending={login.isPending}
          icon={<ArrowIcon className="size-4" />}
        >
          {t('submit')}
        </AuthButton>
      </form>

      <footer className="border-t border-auth-border-doctor pt-[25px] text-center">
        <p className="text-base leading-6 text-auth-secondary">
          {t('doctorLogin.noAccount')}{' '}
          <Link href="/doctor/apply" className="font-medium text-auth-primary hover:underline">
            {t('doctorLogin.contactTeam')}
          </Link>
        </p>
        <p className="pt-2 text-xs font-medium leading-4 text-auth-footer">
          {t('doctorLogin.copyright')}{' '}
          <Link href="/terms" className="hover:underline">
            {t('doctorLogin.terms')}
          </Link>
        </p>
      </footer>
    </div>
  );
}
