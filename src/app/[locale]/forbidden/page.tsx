import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export default async function Forbidden({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="space-y-5">
        <p className="text-5xl font-bold text-foreground-muted" dir="ltr">
          403
        </p>
        <p className="text-lg text-foreground-secondary">{t('errors.forbidden')}</p>
        <Link href="/admin">
          <Button variant="secondary">{t('auth.placeholder.back')}</Button>
        </Link>
      </div>
    </main>
  );
}
