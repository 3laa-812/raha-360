import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AuthSplitLayout } from '@/features/auth/components/auth-layouts';
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export default async function DoctorForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth.forgot');
  return (
    <AuthSplitLayout panelTitle={t('panelTitle')} panelText={t('panelText')}>
      <ForgotPasswordForm app="doctor" />
    </AuthSplitLayout>
  );
}
