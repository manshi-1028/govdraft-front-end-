export type SecurityMetric = {
  id: string
  label: string
  value: string
  detail: string
  tone: 'brand' | 'success' | 'warning' | 'danger'
}

export const securityMetrics: SecurityMetric[] = [
  {
    id: 'posture',
    label: 'Security posture',
    value: '94',
    detail: '+3 since last review',
    tone: 'success',
  },
  {
    id: 'mfa',
    label: 'MFA coverage',
    value: '86%',
    detail: '4 of 29 users pending',
    tone: 'brand',
  },
  {
    id: 'sessions',
    label: 'Active sessions',
    value: '7',
    detail: '2 unrecognized devices',
    tone: 'warning',
  },
  {
    id: 'incidents',
    label: 'Open findings',
    value: '1',
    detail: 'Elevated access request',
    tone: 'danger',
  },
]

export type SecurityControl = {
  id: string
  name: string
  description: string
  status: 'enforced' | 'partial' | 'disabled'
}

export const securityControls: SecurityControl[] = [
  {
    id: 'CTL-0142',
    name: 'Two-factor authentication',
    description: 'Require a hardware key or authenticator app at every sign-in.',
    status: 'enforced',
  },
  {
    id: 'CTL-0187',
    name: 'Single sign-on (SAML)',
    description: 'Federate identity through the agency directory provider.',
    status: 'enforced',
  },
  {
    id: 'CTL-0203',
    name: 'IP allowlist',
    description: 'Restrict workspace access to approved network ranges.',
    status: 'partial',
  },
  {
    id: 'CTL-0231',
    name: 'Session timeout',
    description: 'Sign users out automatically after 30 minutes of inactivity.',
    status: 'enforced',
  },
  {
    id: 'CTL-0274',
    name: 'Document export controls',
    description: 'Block downloads of classified drafts on unmanaged devices.',
    status: 'disabled',
  },
]

export type Session = {
  id: string
  device: string
  client: string
  location: string
  ip: string
  lastActive: string
  current: boolean
  trusted: boolean
}

export const activeSessions: Session[] = [
  {
    id: 'ses_8f21c4a09be3',
    device: 'MacBook Pro 16"',
    client: 'Chrome 141 · macOS 15.2',
    location: 'Washington, DC, US',
    ip: '198.51.100.24',
    lastActive: 'Active now',
    current: true,
    trusted: true,
  },
  {
    id: 'ses_1a77de40cc82',
    device: 'iPhone 16 Pro',
    client: 'GovDraft iOS 3.4.1',
    location: 'Arlington, VA, US',
    ip: '203.0.113.77',
    lastActive: '12 minutes ago',
    current: false,
    trusted: true,
  },
  {
    id: 'ses_c30be1985d7f',
    device: 'Dell Latitude 7450',
    client: 'Edge 140 · Windows 11',
    location: 'Denver, CO, US',
    ip: '192.0.2.153',
    lastActive: '3 hours ago',
    current: false,
    trusted: true,
  },
  {
    id: 'ses_44e0b7a2f915',
    device: 'Unknown device',
    client: 'Firefox 133 · Linux',
    location: 'Frankfurt, DE',
    ip: '198.51.100.201',
    lastActive: '1 day ago',
    current: false,
    trusted: false,
  },
]

export type AuditEvent = {
  id: string
  action: string
  actor: string
  target: string
  timestamp: string
  severity: 'info' | 'notice' | 'warning' | 'critical'
}

export const auditEvents: AuditEvent[] = [
  {
    id: 'evt_9d1f04',
    action: 'security.mfa.enrolled',
    actor: 'r.okafor@agency.gov',
    target: 'YubiKey 5C · slot 2',
    timestamp: '2026-08-22 14:02:11 UTC',
    severity: 'info',
  },
  {
    id: 'evt_9d1ea7',
    action: 'session.revoked',
    actor: 'system',
    target: 'ses_44e0b7a2f915',
    timestamp: '2026-08-22 13:48:37 UTC',
    severity: 'notice',
  },
  {
    id: 'evt_9d1d52',
    action: 'document.classification.changed',
    actor: 'm.lindqvist@agency.gov',
    target: 'DRF-2026-0418 · Controlled',
    timestamp: '2026-08-22 12:19:04 UTC',
    severity: 'warning',
  },
  {
    id: 'evt_9d1c08',
    action: 'auth.failed',
    actor: 'unknown',
    target: '198.51.100.201',
    timestamp: '2026-08-22 09:56:22 UTC',
    severity: 'critical',
  },
  {
    id: 'evt_9d1baf',
    action: 'policy.updated',
    actor: 'a.whitfield@agency.gov',
    target: 'CTL-0203 · IP allowlist',
    timestamp: '2026-08-21 17:31:59 UTC',
    severity: 'notice',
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
