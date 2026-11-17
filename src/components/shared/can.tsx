'use client';

import type { ReactNode } from 'react';
import type { Permission } from '@/config/permissions';
import { useCan } from '@/lib/auth/session-context';

/** Hides UI the user has no permission for. The backend remains the real enforcer. */
export function Can({
  permission,
  children,
  fallback = null,
}: {
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const allowed = useCan();
  return <>{allowed(permission) ? children : fallback}</>;
}
