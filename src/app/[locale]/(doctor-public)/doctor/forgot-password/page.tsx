import { getTranslations, setRequestLocale } from 'next-intl/server';
import { BriefcaseMedicalIcon } from '@/components/icons';
import { SplitIllustrationLayout } from '@/components/ui/auth-layouts-v2';
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export default async function DoctorForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth.forgot');

  const illustrationPanel = (
    <div className="relative flex flex-col items-center justify-center p-6 text-center">
      <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] dark:bg-surface">
        <BriefcaseMedicalIcon className="size-[33.33px] text-auth-primary" />
      </div>
      <h2 className="mb-2 text-2xl font-bold leading-8 text-auth-heading-doctor">
        {t('panelTitle')}
      </h2>
      <p className="max-w-[300px] text-sm leading-[22px] text-auth-secondary">{t('panelText')}</p>
    </div>
  );

  return (
    <SplitIllustrationLayout panel={illustrationPanel}>
      <ForgotPasswordForm app="doctor" />
    </SplitIllustrationLayout>
  );
}
