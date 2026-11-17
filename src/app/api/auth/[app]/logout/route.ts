// MOCK ONLY: remove when the real backend exists.
import { clearSession, isApp, mockOff } from '@/lib/auth/mock-api';

export async function POST(_: Request, { params }: { params: Promise<{ app: string }> }) {
  const off = mockOff();
  if (off) return off;
  const { app } = await params;
  return isApp(app) ? clearSession(app) : new Response(null, { status: 404 });
}
