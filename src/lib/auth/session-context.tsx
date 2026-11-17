'use client';

import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { can, type Permission } from '@/config/permissions';
import { useRouter } from '@/i18n/navigation';
import { setUnauthorizedHandler } from '@/lib/api/http';
import type { AppKind, SessionUser } from '@/types/auth';
import { APP_LOGIN } from './constants';

const SessionContext = createContext<SessionUser | null>(null);

export function SessionProvider({
  app,
  user,
  children,
}: {
  app: AppKind;
  user: SessionUser;
  children: ReactNode;
}) {
  const router = useRouter();
  // Any 401 from the API while signed in sends the user back to login.
  useEffect(() => {
    setUnauthorizedHandler(() => router.replace(APP_LOGIN[app]));
  }, [app, router]);
  return <SessionContext.Provider value={user}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionUser {
  const s = useContext(SessionContext);
  if (!s) throw new Error('useSession must be used inside <SessionProvider>');
  return s;
}

export const useCan = () => {
  const { permissions } = useSession();
  return (permission: Permission) => can(permissions, permission);
};
