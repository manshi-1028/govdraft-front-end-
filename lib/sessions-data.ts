export type SessionStatus = 'active'

export type Session = {
  id: string
  /** Browser display name, e.g. "Chrome". */
  browser: string
  /** Operating system display name, e.g. "Windows". */
  os: string
  /** Full session family identifier (UUID). */
  sessionFamilyId: string
  createdAt: string
  lastActive: string
  status: SessionStatus
  /** True when this row represents the device viewing the dashboard. */
  isCurrent: boolean
}

export const sessions: Session[] = [
  {
    id: 'ses_01',
    browser: 'Chrome',
    os: 'Windows',
    sessionFamilyId: '550e8400-e29b-41d4-a716-446655440001',
    createdAt: 'Today, 09:42',
    lastActive: 'Just now',
    status: 'active',
    isCurrent: true,
  },
  {
    id: 'ses_02',
    browser: 'Safari',
    os: 'iPhone',
    sessionFamilyId: '550e8400-e29b-41d4-a716-446655440002',
    createdAt: 'Today, 07:18',
    lastActive: '12 min ago',
    status: 'active',
    isCurrent: false,
  },
  {
    id: 'ses_03',
    browser: 'Chrome',
    os: 'macOS',
    sessionFamilyId: '550e8400-e29b-41d4-a716-446655440003',
    createdAt: 'Yesterday, 18:24',
    lastActive: '1 hour ago',
    status: 'active',
    isCurrent: false,
  },
  {
    id: 'ses_04',
    browser: 'Firefox',
    os: 'Linux',
    sessionFamilyId: '550e8400-e29b-41d4-a716-446655440004',
    createdAt: '20 Aug 2026, 14:10',
    lastActive: 'Yesterday',
    status: 'active',
    isCurrent: false,
  },
  {
    id: 'ses_05',
    browser: 'Edge',
    os: 'Windows',
    sessionFamilyId: '550e8400-e29b-41d4-a716-446655440005',
    createdAt: '18 Aug 2026, 11:32',
    lastActive: '2 days ago',
    status: 'active',
    isCurrent: false,
  },
]

/** Visually truncate a long identifier, keeping the leading segment. */
export function truncateId(id: string, visibleChars = 13): string {
  if (id.length <= visibleChars) return id
  return `${id.slice(0, visibleChars)}...`
}
