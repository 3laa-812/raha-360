export const PERMISSIONS = [
  'overview.view',
  'doctors.read',
  'doctors.review',
  'doctors.edit',
  'doctors.suspend',
  'nurses.read', // future phase
  'patients.read',
  'patients.edit',
  'tickets.manage',
  'finance.read',
  'transactions.create',
  'payouts.approve',
  'team.manage',
  'audit.read',
] as const;

export type Permission = (typeof PERMISSIONS)[number];
export type AdminRole = 'super_admin' | 'operations' | 'support' | 'finance';

// Defaults per role. The backend returns the effective list in `me`,
// since Super Admin can edit permissions per member.
export const ROLE_PRESETS: Record<AdminRole, readonly Permission[]> = {
  super_admin: PERMISSIONS,
  operations: [
    'overview.view',
    'doctors.read',
    'doctors.review',
    'doctors.edit',
    'doctors.suspend',
    'nurses.read',
  ],
  support: ['overview.view', 'patients.read', 'patients.edit', 'tickets.manage'],
  finance: ['overview.view', 'finance.read', 'transactions.create', 'payouts.approve'],
};

export const can = (granted: readonly Permission[], needed: Permission) => granted.includes(needed);
