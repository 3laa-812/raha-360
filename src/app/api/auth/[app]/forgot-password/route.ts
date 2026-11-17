// MOCK ONLY: remove when the real backend exists.
import { sleep } from '@/lib/auth/mock';
import { isApp, mockOff } from '@/lib/auth/mock-api';

// Always 204, whether or not the email exists (no account enumeration).
export async function POST(_: Request, { params }: { params: Promise<{ app: string }> }) {
  const off = mockOff();
  if (off) return off;
  const { app } = await params;
  if (!isApp(app)) return new Response(null, { status: 404 });
  await sleep(300);
  return new Response(null, { status: 204 });
}
