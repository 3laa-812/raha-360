import 'server-only';
import { cookies } from 'next/headers';
import { getLocale } from 'next-intl/server';
import { redirect } from '@/i18n/navigation';
import { can, type Permission } from '@/config/permissions';
import type { AppKind, SessionUser } from '@/types/auth';
import { ADMIN_RESET_PATH, APP_HOME, APP_LOGIN, SESSION_COOKIE } from './constants';
import { decodeToken, mockEnabled } from './mock';

/** Reads the current session on the server. Returns null when signed out. */
export async function getSession(app: AppKind): Promise<SessionUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE[app])?.value;
  if (!token) return null;

  if (mockEnabled()) return decodeToken(token);

  // Real backend: ask it who this cookie belongs to.
  try {
    const res = await fetch(`${process.env.API_INTERNAL_URL}/auth/${app}/me`, {
      headers: { cookie: `${SESSION_COOKIE[app]}=${token}` },
      cache: 'no-store',
    });
    return res.ok ? ((await res.json()) as SessionUser) : null;
  } catch {
    return null;
  }
}

const go = async (href: string) => redirect({ href, locale: await getLocale() });

export async function requireDoctor(): Promise<SessionUser> {
  const s = await getSession('doctor');
  if (!s) return go(APP_LOGIN.doctor);
  return s;
}

/** Requires an admin session, finished first-login reset, and (optionally) a permission. */
export async function requireAdmin(permission?: Permission): Promise<SessionUser> {
  const s = await getSession('admin');
  if (!s) return go(APP_LOGIN.admin);
  if (s.mustResetPassword) return go(ADMIN_RESET_PATH);
  if (permission && !can(s.permissions, permission)) return go('/forbidden');
  return s;
}

export { APP_HOME };
