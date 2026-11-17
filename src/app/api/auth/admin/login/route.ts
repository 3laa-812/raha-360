// MOCK ONLY: remove when the real backend exists.
import { MOCK_ADMINS, sleep } from '@/lib/auth/mock';
import { apiError, mockOff, withSession } from '@/lib/auth/mock-api';

export async function POST(req: Request) {
  const off = mockOff();
  if (off) return off;
  await sleep(300);
  const { email, password } = await req.json().catch(() => ({}));
  const account = MOCK_ADMINS.find(
    (a) =>
      a.user.email ===
      String(email ?? '')
        .trim()
        .toLowerCase(),
  );
  if (!account || account.password !== password) return apiError(401, 'invalid_credentials');
  return withSession('admin', account.user);
}
