import { getTranslations } from 'next-intl/server';
import { LogoutButton } from '@/features/auth/components/logout-button';
import { requireDoctor } from '@/lib/auth/session';

// PLACEHOLDER: replaced by the real overview in the doctor-core phase.
export default async function DoctorHome() {
  const [user, t] = await Promise.all([requireDoctor(), getTranslations('auth.placeholder')]);
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-8">
      <h1 className="text-2xl font-bold">{t('welcome', { name: user.name })}</h1>
      <p className="text-foreground-secondary">{t('note')}</p>
      <LogoutButton app="doctor" />
    </main>
  );
}
