import {
  BriefcaseMedical,
  HeartPulse,
  LayoutDashboard,
  ShieldCheck,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import type { FeatureKey } from './features';
import type { Permission } from './permissions';

export interface NavItem {
  key: string;
  href: string;
  icon: LucideIcon;
  permission?: Permission;
  feature?: FeatureKey;
}

// Source of truth: the "RBAC Sidebar Architecture" screen in the design.
// Labels come from messages: nav.admin.<key>
export const adminNav: NavItem[] = [
  { key: 'overview', href: '/admin', icon: LayoutDashboard, permission: 'overview.view' },
  { key: 'doctors', href: '/admin/doctors', icon: BriefcaseMedical, permission: 'doctors.read' },
  { key: 'patients', href: '/admin/patients', icon: Users, permission: 'patients.read' },
  {
    key: 'nurses',
    href: '/admin/nurses',
    icon: HeartPulse,
    permission: 'nurses.read',
    feature: 'nurses',
  },
  { key: 'finance', href: '/admin/finance', icon: Wallet, permission: 'finance.read' },
  { key: 'team', href: '/admin/team', icon: ShieldCheck, permission: 'team.manage' },
];
