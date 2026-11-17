import type { ReactNode } from 'react';
import { requireDoctor } from '@/lib/auth/session';
import { SessionProvider } from '@/lib/auth/session-context';

// Pages here depend on the session cookie, so never prerender them.
export const dynamic = 'force-dynamic';

export default async function DoctorAppLayout({ children }: { children: ReactNode }) {
  const user = await requireDoctor();
  return (
    <SessionProvider app="doctor" user={user}>
      {children}
    </SessionProvider>
  );
}
