import { http } from '@/lib/api/http';
import type { AppKind, SessionUser } from '@/types/auth';
import type { AdminLoginValues, DoctorLoginValues } from '../schemas';

// OTP verification is intentionally missing: the OTP screens are UI only for now.
export const authService = {
  doctorLogin: (body: DoctorLoginValues) =>
    http<SessionUser>('/auth/doctor/login', { method: 'POST', body }),
  adminLogin: (body: AdminLoginValues) =>
    http<SessionUser>('/auth/admin/login', { method: 'POST', body }),
  logout: (app: AppKind) => http<void>(`/auth/${app}/logout`, { method: 'POST' }),
  forgotPassword: (app: AppKind, email: string) =>
    http<void>(`/auth/${app}/forgot-password`, { method: 'POST', body: { email } }),
  resetAdminPassword: (body: { currentPassword: string; newPassword: string }) =>
    http<SessionUser>('/auth/admin/reset-password', { method: 'POST', body }),
};
