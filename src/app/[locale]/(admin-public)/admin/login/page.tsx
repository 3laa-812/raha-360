import { getTranslations } from 'next-intl/server';
import { InfoIcon, ShieldPersonIcon } from '@/components/icons';
import { CenteredCardLayout } from '@/components/ui/auth-layouts-v2';
import { AdminLoginForm } from '@/features/auth/components/admin-login-form';
import { safeNext } from '@/lib/auth/redirect';

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const [{ next }, t] = await Promise.all([searchParams, getTranslations('auth.adminLogin')]);

  return (
    <CenteredCardLayout kind="adminLogin" className="relative">
      {/* 4px top bar */}
      <div className="absolute inset-x-0 top-0 h-1 bg-auth-accent" />

      <div className="flex flex-col gap-8 px-[25px] pb-[25px] pt-[33px]">
        <header className="flex flex-col items-center text-center">
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-auth-logo-bg text-auth-accent">
            <ShieldPersonIcon className="h-[23.33px] w-[18.67px]" />
          </div>
          <h1 className="pb-1 text-2xl font-semibold leading-[31.2px] text-auth-heading-admin">
            {t('title')}
          </h1>
          <div>
            <span className="inline-block rounded-md bg-auth-badge-bg/30 px-3 py-1 text-[13px] font-semibold leading-[18px] text-auth-badge-text">
              {t('badge')}
            </span>
          </div>
        </header>

        <AdminLoginForm next={safeNext(next, 'admin')} />

        <footer className="flex items-center justify-center gap-1.5 border-t border-auth-border-admin pt-[17px] text-center">
          <InfoIcon className="size-[11.67px] text-auth-footer" />
          <p className="text-xs font-bold leading-4 tracking-[0.6px] text-auth-footer">
            {t('note')}
          </p>
        </footer>
      </div>
    </CenteredCardLayout>
  );
}
