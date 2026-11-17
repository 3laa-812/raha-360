import { getTranslations } from 'next-intl/server';
import { BriefcaseMedicalIcon } from '@/components/icons';
import { SplitHeroLayout } from '@/components/ui/auth-layouts-v2';
import { DoctorLoginForm } from '@/features/auth/components/doctor-login-form';
import { safeNext } from '@/lib/auth/redirect';

export default async function DoctorLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const [{ next }, t] = await Promise.all([searchParams, getTranslations('auth.doctorLogin')]);

  const hero = (
    <div className="flex flex-col gap-4 text-start">
      <div className="flex items-center gap-2">
        <BriefcaseMedicalIcon className="size-[30px] text-white" />
        <span className="font-sans text-2xl font-bold leading-8 tracking-[-0.6px] text-white">
          Raha 360
        </span>
      </div>
      <h2 className="pt-8 text-[28px] font-bold leading-[35px] text-white">{t('panelTitle')}</h2>
      <p className="max-w-[448px] text-lg leading-7 text-white/80">{t('panelText')}</p>
    </div>
  );

  return (
    <SplitHeroLayout hero={hero}>
      <DoctorLoginForm next={safeNext(next, 'doctor')} />
    </SplitHeroLayout>
  );
}
