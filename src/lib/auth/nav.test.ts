import { describe, expect, it } from 'vitest';
import { adminNav } from '@/config/nav.admin';
import { ROLE_PRESETS, type AdminRole } from '@/config/permissions';
import { visibleNav } from './nav';

const menu = (role: AdminRole) => visibleNav(adminNav, ROLE_PRESETS[role]).map((i) => i.key);

// Source of truth: the "RBAC Sidebar Architecture" frame. Nurses stays hidden by its feature flag.
describe('admin menu per role', () => {
  it('super admin', () =>
    expect(menu('super_admin')).toEqual(['overview', 'doctors', 'patients', 'finance', 'team']));
  it('operations', () => expect(menu('operations')).toEqual(['overview', 'doctors']));
  it('technical support', () => expect(menu('support')).toEqual(['overview', 'patients']));
  it('finance', () => expect(menu('finance')).toEqual(['overview', 'finance']));
  it('shows nothing when permissions are unknown', () =>
    expect(visibleNav(adminNav, null)).toEqual([]));
});
