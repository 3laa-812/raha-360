'use client';

import { useTranslations } from 'next-intl';
import { ApiError } from '@/lib/api/http';

/** Shows a translated message for an API error code (falls back to a generic one). */
export function FormError({ error }: { error: unknown }) {
  const te = useTranslations('errors');
  if (!error) return null;
  const code = error instanceof ApiError ? error.code : 'generic';
  return (
    <p role="alert" className="rounded-md bg-danger-soft px-3 py-2 text-sm text-danger">
      {te.has(code as never) ? te(code as never) : te('generic')}
    </p>
  );
}
