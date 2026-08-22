import { FileText, Lock, Shield, Users, type LucideIcon } from 'lucide-react'

export type SecurityMetric = {
  id: string
  label: string
  value: string
  detail: string
  icon: LucideIcon
  /** Percentage rendered as a circular progress indicator, when applicable. */
  progress?: number
}

export const securityMetrics: SecurityMetric[] = [
  {
    id: 'active-sessions',
    label: 'Active Sessions',
    value: '3',
    detail: '1 rotated in last hour',
    icon: Shield,
  },
  {
    id: 'security-score',
    label: 'Security Score',
    value: '98/100',
    detail: 'Excellent security posture',
    icon: Lock,
    progress: 98,
  },
  {
    id: 'documents',
    label: 'Documents',
    value: '142',
    detail: '12 drafts pending review',
    icon: FileText,
  },
  {
    id: 'team-size',
    label: 'Team Size',
    value: '8',
    detail: '1 invite pending',
    icon: Users,
  },
]

export type Notification = {
  id: string
  title: string
  detail: string
  time: string
}

export const notifications: Notification[] = [
  {
    id: 'ntf_01',
    title: 'Unrecognized sign-in blocked',
    detail: 'Frankfurt, DE · 198.51.100.201',
    time: '9m',
  },
  {
    id: 'ntf_02',
    title: 'Export control policy needs review',
    detail: 'CTL-0274 has been disabled for 6 days',
    time: '2h',
  },
  {
    id: 'ntf_03',
    title: 'Quarterly access review opens Monday',
    detail: '29 accounts scheduled for attestation',
    time: '1d',
  },
]

export const currentUser = {
  name: 'Amara Whitfield',
  email: 'a.whitfield@agency.gov',
  role: 'Security administrator',
  initials: 'AW',
}
