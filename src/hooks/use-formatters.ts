'use client';

import { useLocale } from 'next-intl';
import { useMemo } from 'react';
import { createFormatters, type FormatOptions } from '@/utils/format';

export function useFormatters(options?: FormatOptions) {
  const locale = useLocale();
  const timeZone = options?.timeZone;
  return useMemo(() => createFormatters(locale, { timeZone }), [locale, timeZone]);
}
