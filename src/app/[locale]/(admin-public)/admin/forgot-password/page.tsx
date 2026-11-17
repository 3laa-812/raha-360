import { setRequestLocale } from 'next-intl/server';
import { CenteredCardLayout } from '@/components/ui/auth-layouts-v2';
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

// Not in Figma (D4): reuses the doctor forgot password form in an admin card.
export default async function AdminForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <CenteredCardLayout kind="adminLogin" className="p-8">
      <ForgotPasswordForm app="admin" />
    </CenteredCardLayout>
  );
}
