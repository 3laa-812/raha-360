// MOCK ONLY: remove when the real backend exists.
import { cookies } from 'next/headers';
import { isStrongPassword } from '@/features/auth/schemas';
import { SESSION_COOKIE } from '@/lib/auth/constants';
import { decodeToken, MOCK_ADMINS, sleep } from '@/lib/auth/mock';
import { apiError, mockOff, withSession } from '@/lib/auth/mock-api';

export async function POST(req: Request) {
  const off = mockOff();
  if (off) return off;
  await sleep(300);
  const token = (await cookies()).get(SESSION_COOKIE.admin)?.value;
  const session = token ? decodeToken(token) : null;
  if (!session) return apiError(401, 'session_expired');

  const { currentPassword, newPassword } = await req.json().catch(() => ({}));
  const account = MOCK_ADMINS.find((a) => a.user.id === session.id);
  if (!account || account.password !== currentPassword)
    return apiError(400, 'wrong_current_password');
  if (!isStrongPassword(String(newPassword ?? ''))) return apiError(400, 'weak_password');

  return withSession('admin', { ...session, mustResetPassword: false });
}
