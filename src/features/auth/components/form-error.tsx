'use client';

import { useTranslations } from 'next-intl';
import { ApiError } from '@/lib/api/http';

/** Shows a translated message for an API error code (falls back to a generic one). */
export function FormError({ error }: { error: unknown }) {
  const te = useTranslations('errors');
  if (!error) return null;
  const code = error instanceof ApiError ? error.code : 'generic';
  return (
    <p
      role="alert"
      className="rounded-lg bg-[#FEF2F2] px-3 py-2 text-sm leading-[22px] text-[#DC2626] dark:bg-danger-soft dark:text-danger"
    >
      {te.has(code as never) ? te(code as never) : te('generic')}
    </p>
  );
}
