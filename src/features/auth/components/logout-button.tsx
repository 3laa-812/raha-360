'use client';

import { LogOut } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/i18n/navigation';
import { APP_LOGIN } from '@/lib/auth/constants';
import type { AppKind } from '@/types/auth';
import { useLogout } from '../hooks/use-auth';

export function LogoutButton({ app }: { app: AppKind }) {
  const t = useTranslations('common.actions');
  const router = useRouter();
  const logout = useLogout(app);
  return (
    <Button
      variant="danger"
      disabled={logout.isPending}
      onClick={() => logout.mutate(undefined, { onSuccess: () => router.replace(APP_LOGIN[app]) })}
    >
      <LogOut aria-hidden className="size-4" />
      {t('logout')}
    </Button>
  );
}
