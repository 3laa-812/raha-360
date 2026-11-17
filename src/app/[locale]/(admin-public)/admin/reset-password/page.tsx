import { getTranslations } from 'next-intl/server';
import { CenteredCardLayout } from '@/components/ui/auth-layouts-v2';
import { LockResetIcon } from '@/components/icons';
import { ResetPasswordForm } from '@/features/auth/components/reset-password-form';
import { redirect } from '@/i18n/navigation';
import { getSession } from '@/lib/auth/session';

export const dynamic = 'force-dynamic'; // depends on the session cookie

export default async function AdminResetPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await getSession('admin');
  if (!session) redirect({ href: '/admin/login', locale });
  else if (!session.mustResetPassword) redirect({ href: '/admin', locale });

  const t = await getTranslations('auth.reset');
  return (
    <CenteredCardLayout kind="reset">
      <div className="p-8">
        <header className="mb-6 flex flex-col items-center text-center">
          <div className="mb-2 flex size-16 items-center justify-center rounded-full bg-auth-primary/10 text-auth-primary">
            <LockResetIcon className="size-[26.67px]" />
          </div>
          <h1 className="text-[32px] font-bold leading-[38.4px] tracking-[-0.64px] text-auth-heading-admin">
            {t('title')}
          </h1>
          <p className="mt-2 px-2 text-sm leading-5 text-auth-label">{t('subtitle')}</p>
        </header>
        <ResetPasswordForm />
      </div>
    </CenteredCardLayout>
  );
}
