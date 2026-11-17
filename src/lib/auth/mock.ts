// MOCK ONLY. Stands in for the backend until it exists.
// The real backend sets an opaque httpOnly cookie; this one holds the user as base64url JSON.
import { PERMISSIONS, ROLE_PRESETS, type AdminRole } from '@/config/permissions';
import type { AppKind, SessionUser } from '@/types/auth';

export const mockEnabled = () =>
  process.env.MOCK_API ? process.env.MOCK_API === 'true' : process.env.NODE_ENV !== 'production';

interface MockAccount {
  user: SessionUser;
  password: string;
  license?: string;
}

const admin = (
  id: string,
  name: string,
  email: string,
  role: AdminRole,
  extra: Partial<SessionUser> = {},
) => ({
  id,
  type: 'admin' as const,
  name,
  email,
  role,
  permissions: [...ROLE_PRESETS[role]],
  ...extra,
});

export const MOCK_DOCTORS: MockAccount[] = [
  {
    user: {
      id: 'd1',
      type: 'doctor',
      name: 'د. أحمد علي',
      email: 'doctor@raha360.com',
      permissions: [],
    },
    password: 'Doctor@123',
    license: 'LMD-84729',
  },
];

export const MOCK_ADMINS: MockAccount[] = [
  { user: admin('a1', 'أحمد محمد', 'super@raha360.com', 'super_admin'), password: 'Admin@123' },
  { user: admin('a2', 'سارة علي', 'ops@raha360.com', 'operations'), password: 'Admin@123' },
  { user: admin('a3', 'عمر خالد', 'support@raha360.com', 'support'), password: 'Admin@123' },
  { user: admin('a4', 'فاطمة حسن', 'finance@raha360.com', 'finance'), password: 'Admin@123' },
  // First login: must set a new password (temporary: Temp@123)
  {
    user: admin('a5', 'كريم مصطفى', 'new@raha360.com', 'operations', { mustResetPassword: true }),
    password: 'Temp@123',
  },
];

export const ALL_PERMISSIONS = PERMISSIONS;

export const encodeToken = (user: SessionUser) =>
  Buffer.from(JSON.stringify(user)).toString('base64url');

export function decodeToken(token: string): SessionUser | null {
  try {
    return JSON.parse(Buffer.from(token, 'base64url').toString('utf8')) as SessionUser;
  } catch {
    return null;
  }
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
export type { AppKind };
