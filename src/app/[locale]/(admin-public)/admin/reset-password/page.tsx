import { getTranslations } from 'next-intl/server';
import { AuthBadgeIcon, AuthCardLayout } from '@/features/auth/components/auth-layouts';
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
    <AuthCardLayout>
      <div className="mb-6 space-y-3 text-center">
        <AuthBadgeIcon />
        <h1 className="text-xl font-bold">{t('title')}</h1>
        <p className="text-sm text-foreground-secondary">{t('subtitle')}</p>
      </div>
      <ResetPasswordForm />
    </AuthCardLayout>
  );
}
