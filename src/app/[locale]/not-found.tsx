import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('errors');
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <p className="text-lg text-foreground-secondary">{t('notFound')}</p>
    </main>
  );
}
