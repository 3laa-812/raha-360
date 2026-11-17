import { getTranslations } from 'next-intl/server';
import { adminNav } from '@/config/nav.admin';
import { LogoutButton } from '@/features/auth/components/logout-button';
import { visibleNav } from '@/lib/auth/nav';
import { requireAdmin } from '@/lib/auth/session';

// PLACEHOLDER: replaced by the real shell and dashboards in the admin-core phase.
// It shows the RBAC result for the signed-in role.
export default async function AdminHome() {
  const [user, t, tc] = await Promise.all([
    requireAdmin(),
    getTranslations('auth'),
    getTranslations('common.nav.admin'),
  ]);
  const items = visibleNav(adminNav, user.permissions);
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">{t('placeholder.welcome', { name: user.name })}</h1>
        <p className="text-foreground-secondary">{t('placeholder.note')}</p>
      </div>
      <dl className="space-y-4 rounded-lg border border-border bg-surface p-5 text-sm shadow-card">
        <div>
          <dt className="text-foreground-secondary">{t('placeholder.role')}</dt>
          <dd className="font-medium">{user.role ? t(`roles.${user.role}`) : '-'}</dd>
        </div>
        <div>
          <dt className="text-foreground-secondary">{t('placeholder.menu')}</dt>
          <dd className="font-medium" data-testid="nav">
            {items.map((i) => tc(i.key as never)).join(' · ')}
          </dd>
        </div>
        <div>
          <dt className="text-foreground-secondary">{t('placeholder.permissions')}</dt>
          <dd dir="ltr" className="text-start text-foreground-secondary">
            {user.permissions.join(', ')}
          </dd>
        </div>
      </dl>
      <LogoutButton app="admin" />
    </main>
  );
}
