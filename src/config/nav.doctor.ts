import {
  BriefcaseMedical,
  CalendarDays,
  CircleHelp,
  LayoutDashboard,
  Settings,
  Users,
  Wallet,
} from 'lucide-react';
import type { NavItem } from './nav.admin';

// Labels come from messages: nav.doctor.<key>
export const doctorNav: NavItem[] = [
  { key: 'overview', href: '/doctor', icon: LayoutDashboard },
  { key: 'appointments', href: '/doctor/appointments', icon: CalendarDays },
  { key: 'patients', href: '/doctor/patients', icon: Users },
  {
    key: 'consultations',
    href: '/doctor/consultations',
    icon: BriefcaseMedical,
    feature: 'consultations',
  },
  { key: 'earnings', href: '/doctor/earnings', icon: Wallet },
  { key: 'settings', href: '/doctor/settings/profile', icon: Settings },
  { key: 'help', href: '/doctor/help', icon: CircleHelp },
];
