// One formatter set per locale. Both locales use Western digits and the
// Gregorian calendar, so numbers and dates look the same in Arabic and English.
const INTL_TAG: Record<string, string> = {
  ar: 'ar-u-ca-gregory-nu-latn',
  en: 'en-GB-u-ca-gregory-nu-latn',
};

export interface FormatOptions {
  timeZone?: string;
}

export function createFormatters(locale: string, { timeZone }: FormatOptions = {}) {
  const tag = INTL_TAG[locale] ?? INTL_TAG.en!;
  const toDate = (v: Date | string | number) => (v instanceof Date ? v : new Date(v));
  // en-GB prints "am/pm"; the design uses "AM/PM".
  const meridiem = (s: string) =>
    locale === 'en' ? s.replace(/\b([ap])m\b/g, (_, c: string) => `${c.toUpperCase()}M`) : s;

  return {
    date: (v: Date | string | number) =>
      new Intl.DateTimeFormat(tag, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone,
      }).format(toDate(v)),
    time: (v: Date | string | number) =>
      meridiem(
        new Intl.DateTimeFormat(tag, {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
          timeZone,
        }).format(toDate(v)),
      ),
    dateTime: (v: Date | string | number) =>
      meridiem(
        new Intl.DateTimeFormat(tag, {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
          timeZone,
        }).format(toDate(v)),
      ),
    number: (v: number) => new Intl.NumberFormat(tag).format(v),
    percent: (v: number) =>
      new Intl.NumberFormat(tag, { style: 'percent', maximumFractionDigits: 1 }).format(v),
    currency: (amount: number, currency: string) =>
      new Intl.NumberFormat(tag, { style: 'currency', currency, maximumFractionDigits: 2 }).format(
        amount,
      ),
    relative: (v: Date | string | number, now: Date = new Date()) => {
      const rtf = new Intl.RelativeTimeFormat(tag, { numeric: 'auto' });
      const diffSec = Math.round((toDate(v).getTime() - now.getTime()) / 1000);
      const units: [Intl.RelativeTimeFormatUnit, number][] = [
        ['day', 86400],
        ['hour', 3600],
        ['minute', 60],
      ];
      for (const [unit, secs] of units) {
        if (Math.abs(diffSec) >= secs) return rtf.format(Math.round(diffSec / secs), unit);
      }
      return rtf.format(diffSec, 'second');
    },
  };
}

export type Formatters = ReturnType<typeof createFormatters>;
