import { getTranslations } from 'next-intl/server';
import { AuthSplitLayout } from '@/features/auth/components/auth-layouts';
import { DoctorLoginForm } from '@/features/auth/components/doctor-login-form';
import { safeNext } from '@/lib/auth/redirect';

export default async function DoctorLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const [{ next }, t] = await Promise.all([searchParams, getTranslations('auth.doctorLogin')]);
  return (
    <AuthSplitLayout panelTitle={t('panelTitle')} panelText={t('panelText')}>
      <DoctorLoginForm next={safeNext(next, 'doctor')} />
    </AuthSplitLayout>
  );
}
