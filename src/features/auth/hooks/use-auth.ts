'use client';

import { useMutation } from '@tanstack/react-query';
import type { AppKind } from '@/types/auth';
import { authService } from '../services/auth.service';

export const useDoctorLogin = () => useMutation({ mutationFn: authService.doctorLogin });
export const useAdminLogin = () => useMutation({ mutationFn: authService.adminLogin });
export const useLogout = (app: AppKind) =>
  useMutation({ mutationFn: () => authService.logout(app) });
export const useForgotPassword = (app: AppKind) =>
  useMutation({ mutationFn: (email: string) => authService.forgotPassword(app, email) });
export const useResetAdminPassword = () =>
  useMutation({ mutationFn: authService.resetAdminPassword });
