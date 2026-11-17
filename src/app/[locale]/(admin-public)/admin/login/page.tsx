import { getTranslations } from 'next-intl/server';
import { AdminLoginForm } from '@/features/auth/components/admin-login-form';
import { AuthBadgeIcon, AuthCardLayout } from '@/features/auth/components/auth-layouts';
import { safeNext } from '@/lib/auth/redirect';

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const [{ next }, t] = await Promise.all([searchParams, getTranslations('auth.adminLogin')]);
  return (
    <AuthCardLayout>
      <div className="mb-6 space-y-3 text-center">
        <AuthBadgeIcon />
        <h1 className="text-xl font-bold">{t('title')}</h1>
        <span className="inline-block rounded-full bg-warning-soft px-3 py-1 text-xs font-medium text-warning">
          {t('badge')}
        </span>
      </div>
      <AdminLoginForm next={safeNext(next, 'admin')} />
      <p className="mt-6 border-t border-border pt-4 text-center text-xs text-foreground-secondary">
        {t('note')}
      </p>
    </AuthCardLayout>
  );
}
