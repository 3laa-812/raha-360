// MOCK ONLY: remove when the real backend exists.
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SESSION_COOKIE } from '@/lib/auth/constants';
import { decodeToken } from '@/lib/auth/mock';
import { apiError, isApp, mockOff } from '@/lib/auth/mock-api';

export async function GET(_: Request, { params }: { params: Promise<{ app: string }> }) {
  const off = mockOff();
  if (off) return off;
  const { app } = await params;
  if (!isApp(app)) return apiError(404, 'not_found');
  const token = (await cookies()).get(SESSION_COOKIE[app])?.value;
  const user = token ? decodeToken(token) : null;
  return user ? NextResponse.json(user) : apiError(401, 'session_expired');
}
