import {
  Brain,
  FileText,
  LayoutDashboard,
  PencilRuler,
  ScrollText,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = {
  label: string
  href: string
  icon: LucideIcon
  badge?: string
}

export const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Documents', href: '/documents', icon: FileText },
  { label: 'Drafts', href: '/drafts', icon: PencilRuler, badge: '12' },
  { label: 'Security', href: '/security', icon: ShieldCheck },
  { label: 'Audit Logs', href: '/audit-logs', icon: ScrollText },
  { label: 'Intelligence', href: '/intelligence', icon: Brain },
  { label: 'Settings', href: '/settings', icon: Settings },
]
