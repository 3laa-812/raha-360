import type { AdminRole, Permission } from '@/config/permissions';

export type AppKind = 'doctor' | 'admin';

export interface SessionUser {
  id: string;
  type: AppKind;
  name: string;
  email: string;
  role?: AdminRole; // admin only
  permissions: Permission[]; // admin only; doctors have none
  mustResetPassword?: boolean; // admin first login
}
