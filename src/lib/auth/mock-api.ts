import { NextResponse } from 'next/server';
import type { AppKind, SessionUser } from '@/types/auth';
import { SESSION_COOKIE } from './constants';
import { encodeToken, mockEnabled } from './mock';

export const mockOff = () =>
  mockEnabled() ? null : NextResponse.json({ code: 'not_found' }, { status: 404 });

export const apiError = (status: number, code: string) => NextResponse.json({ code }, { status });

export function withSession(app: AppKind, user: SessionUser) {
  const res = NextResponse.json(user);
  res.cookies.set(SESSION_COOKIE[app], encodeToken(user), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8,
  });
  return res;
}

export const clearSession = (app: AppKind) => {
  const res = new NextResponse(null, { status: 204 });
  res.cookies.delete(SESSION_COOKIE[app]);
  return res;
};

export const isApp = (v: string): v is AppKind => v === 'doctor' || v === 'admin';
