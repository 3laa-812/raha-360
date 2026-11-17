import type { AppKind } from '@/types/auth';

// Separate cookies so a doctor session never grants admin access.
export const SESSION_COOKIE: Record<AppKind, string> = {
  doctor: 'raha_doctor_session',
  admin: 'raha_admin_session',
};

export const APP_HOME: Record<AppKind, string> = { doctor: '/doctor', admin: '/admin' };
export const APP_LOGIN: Record<AppKind, string> = {
  doctor: '/doctor/login',
  admin: '/admin/login',
};
export const ADMIN_RESET_PATH = '/admin/reset-password';
