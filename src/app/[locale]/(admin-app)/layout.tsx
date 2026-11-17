import type { ReactNode } from 'react';
import { requireAdmin } from '@/lib/auth/session';
import { SessionProvider } from '@/lib/auth/session-context';

// Pages here depend on the session cookie, so never prerender them.
export const dynamic = 'force-dynamic';

export default async function AdminAppLayout({ children }: { children: ReactNode }) {
  const user = await requireAdmin(); // also bounces to the password reset on first login
  return (
    <SessionProvider app="admin" user={user}>
      {children}
    </SessionProvider>
  );
}
