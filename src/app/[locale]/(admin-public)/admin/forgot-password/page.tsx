import { setRequestLocale } from 'next-intl/server';
import { AuthCardLayout } from '@/features/auth/components/auth-layouts';
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

// Not in the design: reuses the doctor form because the admin login links to it.
export default async function AdminForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <AuthCardLayout>
      <ForgotPasswordForm app="admin" />
    </AuthCardLayout>
  );
}
