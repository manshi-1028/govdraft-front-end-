export type AuditDotColor = 'green' | 'blue' | 'amber' | 'red' | 'cyan'

export type AuditEvent = {
  id: string
  /** Short event category label, e.g. "LOGIN". */
  category: string
  /** Dot color mapped to the event's semantic meaning. */
  dot: AuditDotColor
  /** Primary event description. */
  title: string
  /** Secondary technical detail rendered in muted text. */
  detail: string
  /** Portion of `detail` rendered in monospace (IPs, IDs, filenames). */
  mono?: string
  /** Relative timestamp, e.g. "2 min ago". */
  timestamp: string
}

export const auditEvents: AuditEvent[] = [
  {
    id: 'evt-1',
    category: 'LOGIN',
    dot: 'green',
    title: 'sarah.chen@govdraft.io logged in from 203.0.113.45',
    mono: '203.0.113.45',
    detail: 'Chrome / Windows',
    timestamp: '2 min ago',
  },
  {
    id: 'evt-2',
    category: 'TOKEN REFRESH',
    dot: 'blue',
    title: 'Token refreshed',
    detail: 'Session family 550e84...',
    mono: '550e84...',
    timestamp: '5 min ago',
  },
  {
    id: 'evt-3',
    category: 'PASSWORD RESET',
    dot: 'amber',
    title: 'Password reset requested',
    detail: 'sarah.chen@govdraft.io',
    timestamp: '1 hour ago',
  },
  {
    id: 'evt-4',
    category: 'SESSION REVOKED',
    dot: 'red',
    title: 'Session revoked',
    detail: 'Family 550e84... invalidated',
    mono: '550e84...',
    timestamp: '2 hours ago',
  },
  {
    id: 'evt-5',
    category: 'LOGIN',
    dot: 'green',
    title: 'amara.whitfield@govdraft.io logged in from 198.51.100.22',
    mono: '198.51.100.22',
    detail: 'Safari / macOS',
    timestamp: '3 hours ago',
  },
  {
    id: 'evt-6',
    category: 'DOCUMENT ACCESS',
    dot: 'cyan',
    title: 'Document accessed',
    detail: 'classified-budget-2026.pdf',
    mono: 'classified-budget-2026.pdf',
    timestamp: '5 hours ago',
  },
]

export const dotColorClass: Record<AuditDotColor, string> = {
  green: 'bg-success',
  blue: 'bg-sky-400',
  amber: 'bg-warning',
  red: 'bg-destructive',
  cyan: 'bg-primary',
}
