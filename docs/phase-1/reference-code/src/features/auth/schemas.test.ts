import { describe, expect, it } from 'vitest';
import {
  adminLoginSchema,
  doctorLoginSchema,
  forgotPasswordSchema,
  isStrongPassword,
  passwordChecks,
  resetPasswordSchema,
} from './schemas';

const firstIssue = (r: {
  success: boolean;
  error?: { issues: { message: string; path: PropertyKey[] }[] };
}) => r.error?.issues[0];

describe('passwordChecks', () => {
  it('reports each rule separately', () => {
    expect(passwordChecks('abc')).toEqual({
      length: false,
      upper: false,
      number: false,
      special: false,
    });
    expect(passwordChecks('Abcdef1!')).toEqual({
      length: true,
      upper: true,
      number: true,
      special: true,
    });
    expect(passwordChecks('abcdefg1!')).toMatchObject({ upper: false });
  });
  it('treats whitespace as not special', () => {
    expect(passwordChecks('Abcdefg1 ').special).toBe(false);
  });
  it('isStrongPassword needs all four', () => {
    expect(isStrongPassword('Abcdef1!')).toBe(true);
    expect(isStrongPassword('Abcdefgh1')).toBe(false);
  });
});

describe('login schemas', () => {
  it('doctor: identifier and password required', () => {
    expect(
      firstIssue(doctorLoginSchema.safeParse({ identifier: '  ', password: '' }))?.message,
    ).toBe('required');
    expect(doctorLoginSchema.safeParse({ identifier: 'LMD-84729', password: 'x' }).success).toBe(
      true,
    );
  });
  it('admin: empty email is "required", bad email is "email"', () => {
    expect(firstIssue(adminLoginSchema.safeParse({ email: '', password: 'x' }))?.message).toBe(
      'required',
    );
    expect(firstIssue(adminLoginSchema.safeParse({ email: 'nope', password: 'x' }))?.message).toBe(
      'email',
    );
  });
  it('forgot password validates the email', () => {
    expect(forgotPasswordSchema.safeParse({ email: 'dr@clinic.com' }).success).toBe(true);
    expect(forgotPasswordSchema.safeParse({ email: 'dr@' }).success).toBe(false);
  });
});

describe('resetPasswordSchema', () => {
  const ok = { currentPassword: 'Temp@123', newPassword: 'Abcdef1!', confirmPassword: 'Abcdef1!' };
  it('accepts a strong, matching, different password', () => {
    expect(resetPasswordSchema.safeParse(ok).success).toBe(true);
  });
  it('rejects a weak password', () => {
    const r = resetPasswordSchema.safeParse({ ...ok, newPassword: 'abc', confirmPassword: 'abc' });
    expect(firstIssue(r)?.message).toBe('passwordRules');
  });
  it('rejects a mismatch on the confirm field', () => {
    const i = firstIssue(resetPasswordSchema.safeParse({ ...ok, confirmPassword: 'Different1!' }));
    expect(i).toMatchObject({ message: 'passwordMismatch', path: ['confirmPassword'] });
  });
  it('rejects the same password as the current one', () => {
    const r = resetPasswordSchema.safeParse({
      currentPassword: 'Abcdef1!',
      newPassword: 'Abcdef1!',
      confirmPassword: 'Abcdef1!',
    });
    expect(firstIssue(r)?.message).toBe('passwordSame');
  });
});
