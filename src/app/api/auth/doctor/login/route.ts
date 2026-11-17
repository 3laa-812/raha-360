// MOCK ONLY: remove when the real backend exists.
import { MOCK_DOCTORS, sleep } from '@/lib/auth/mock';
import { apiError, mockOff, withSession } from '@/lib/auth/mock-api';

export async function POST(req: Request) {
  const off = mockOff();
  if (off) return off;
  await sleep(300);
  const { identifier, password } = await req.json().catch(() => ({}));
  const id = String(identifier ?? '')
    .trim()
    .toLowerCase();
  const account = MOCK_DOCTORS.find((d) => d.user.email === id || d.license?.toLowerCase() === id);
  // Same error for unknown user and wrong password (no account enumeration).
  if (!account || account.password !== password) return apiError(401, 'invalid_credentials');
  return withSession('doctor', account.user);
}
