import { isEnabled } from '@/config/features';
import type { NavItem } from '@/config/nav.admin';
import { can, type Permission } from '@/config/permissions';

/** Keeps only the items the user may see and whose feature is switched on. */
export const visibleNav = (items: NavItem[], granted: readonly Permission[] | null) =>
  items.filter(
    (i) =>
      (!i.feature || isEnabled(i.feature)) &&
      (!i.permission || (granted !== null && can(granted, i.permission))),
  );
