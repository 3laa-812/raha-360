import { z } from 'zod';

// Error messages are keys in messages/<locale>/validation.json.
const required = z.string().trim().min(1, 'required');

export const passwordChecks = (v: string) => ({
  length: v.length >= 8,
  upper: /[A-Z]/.test(v),
  number: /\d/.test(v),
  special: /[^A-Za-z0-9\s]/.test(v),
});
export const isStrongPassword = (v: string) => Object.values(passwordChecks(v)).every(Boolean);

export const doctorLoginSchema = z.object({
  identifier: required, // email or license number
  password: z.string().min(1, 'required'),
});

export const adminLoginSchema = z.object({
  email: required.email('email'),
  password: z.string().min(1, 'required'),
});

export const forgotPasswordSchema = z.object({ email: required.email('email') });

export const resetPasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'required'),
    newPassword: z.string().min(1, 'required').refine(isStrongPassword, 'passwordRules'),
    confirmPassword: z.string().min(1, 'required'),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'passwordMismatch',
  })
  .refine((v) => v.newPassword !== v.currentPassword, {
    path: ['newPassword'],
    message: 'passwordSame',
  });

export type DoctorLoginValues = z.infer<typeof doctorLoginSchema>;
export type AdminLoginValues = z.infer<typeof adminLoginSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
