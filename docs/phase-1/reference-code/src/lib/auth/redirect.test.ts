import { describe, expect, it } from 'vitest';
import { safeNext } from './redirect';

describe('safeNext', () => {
  it('keeps a same-app path', () => {
    expect(safeNext('/doctor/patients?x=1', 'doctor')).toBe('/doctor/patients?x=1');
    expect(safeNext('/admin/finance', 'admin')).toBe('/admin/finance');
  });
  it.each([
    undefined,
    '',
    '//evil.com',
    '/\\evil.com',
    'https://evil.com',
    '/admin',
    '/doctor:evil',
  ])('falls back for %s', (value) => {
    expect(safeNext(value as string | undefined, 'doctor')).toBe('/doctor');
  });
  it('does not let a doctor path through for admin', () => {
    expect(safeNext('/doctor', 'admin')).toBe('/admin');
  });
});
