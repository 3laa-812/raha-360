import { routing } from '@/i18n/routing';
import { APP_HOME, APP_LOGIN, SESSION_COOKIE } from '@/lib/auth/constants';
import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';

const intl = createMiddleware(routing);

const PUBLIC_DOCTOR = /^\/doctor\/(login|forgot-password|verify|apply(\/.*)?)$/;
const PUBLIC_ADMIN = /^\/admin\/(login|forgot-password)$/;
const LOCALE_PATH = new RegExp(`^/(${routing.locales.join('|')})(/.*)?$`);

/**
 * Coarse gate: is there a session cookie for this app? Role and permission
 * checks run on the server in the app layouts (lib/auth/session.ts), because
 * the real cookie is opaque and only the backend can say who it belongs to.
 */
export default function middleware(req: NextRequest) {
  const match = req.nextUrl.pathname.match(LOCALE_PATH);
  if (!match) return intl(req); // "/" and unknown paths: let next-intl add the locale

  const [, locale, rest = '/'] = match;
  const path = rest.replace(/\/$/, '') || '/';
  const app = path.startsWith('/doctor') ? 'doctor' : path.startsWith('/admin') ? 'admin' : null;

  if (app) {
    const signedIn = req.cookies.has(SESSION_COOKIE[app]);
    const isPublic = (app === 'doctor' ? PUBLIC_DOCTOR : PUBLIC_ADMIN).test(path);
    let target: string | null = null;

    if (!signedIn && !isPublic) target = `${APP_LOGIN[app]}?next=${encodeURIComponent(path)}`;
    else if (signedIn && path === APP_LOGIN[app]) target = APP_HOME[app];

    if (target) return NextResponse.redirect(new URL(`/${locale}${target}`, req.url));
  }
  return intl(req);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
