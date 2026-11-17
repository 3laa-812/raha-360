import { describe, expect, it } from 'vitest';
import { createFormatters } from './format';

const sample = new Date('2026-01-15T10:30:00+02:00');
const opts = { timeZone: 'Africa/Cairo' };
// Intl puts a non-breaking space (U+00A0) between currency code and amount.
const plain = (s: string) => s.replace(/\u00a0/g, ' ');

describe('formatters', () => {
  it('uses Western digits and Gregorian dates in Arabic', () => {
    const f = createFormatters('ar', opts);
    expect(f.date(sample)).toBe('15 يناير 2026');
    expect(f.time(sample)).toBe('10:30 ص');
    expect(f.number(124592)).toBe('124,592');
  });
  it('uses AM/PM in capitals in English', () => {
    const f = createFormatters('en', opts);
    expect(f.date(sample)).toBe('15 Jan 2026');
    expect(f.time(sample)).toBe('10:30 AM');
  });
  it('formats money per currency', () => {
    expect(plain(createFormatters('en').currency(450, 'EGP'))).toBe('EGP 450.00');
    expect(createFormatters('ar').currency(12500, 'SAR')).toContain('12,500.00');
  });
});
