import { Cookie, KeyRound, RefreshCw, ShieldCheck, FileKey, type LucideIcon } from 'lucide-react'

export type ConfigStatusKind = 'ok'

export type SecurityConfigItem = {
  id: string
  /** Setting name, e.g. "Password Hashing". */
  label: string
  /** Technical value rendered in a monospace badge. */
  value: string
  /** Compliance status for the setting. */
  status: ConfigStatusKind
  icon: LucideIcon
}

export const securityConfigItems: SecurityConfigItem[] = [
  {
    id: 'password-hashing',
    label: 'Password Hashing',
    value: 'Argon2id',
    status: 'ok',
    icon: KeyRound,
  },
  {
    id: 'jwt-algorithm',
    label: 'JWT Algorithm',
    value: 'HS256 · 15min TTL',
    status: 'ok',
    icon: FileKey,
  },
  {
    id: 'refresh-rotation',
    label: 'Refresh Rotation',
    value: 'Family-based invalidation',
    status: 'ok',
    icon: RefreshCw,
  },
  {
    id: 'csrf-protection',
    label: 'CSRF Protection',
    value: 'Double-submit cookie',
    status: 'ok',
    icon: ShieldCheck,
  },
  {
    id: 'cookies',
    label: 'Cookies',
    value: 'HttpOnly · Secure · SameSite=Lax',
    status: 'ok',
    icon: Cookie,
  },
]
