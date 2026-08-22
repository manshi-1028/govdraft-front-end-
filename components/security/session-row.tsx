'use client'

import { X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { truncateId, type Session } from '@/lib/sessions-data'
import { DeviceInfo } from '@/components/security/device-info'
import { SessionStatus } from '@/components/security/session-status'

interface SessionRowProps {
  session: Session
  /** Reserved for later: revoking a session. No-op for now. */
  onRevoke?: (id: string) => void
}

function ThisDeviceBadge() {
  return (
    <span className="inline-flex items-center rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-primary uppercase">
      This Device
    </span>
  )
}

/** Desktop table row. */
export function SessionRow({ session, onRevoke }: SessionRowProps) {
  return (
    <tr
      className={cn(
        'group/row border-b border-white/[0.06] last:border-b-0',
        '[&>td]:transition-colors [&>td]:duration-150 [&>td]:ease-in-out',
        session.isCurrent
          ? '[&>td]:bg-primary/[0.04] [&:hover>td]:bg-primary/[0.09]'
          : '[&:hover>td]:bg-white/[0.05]',
      )}
    >
      <td className="relative py-3.5 pr-4 pl-6">
        {session.isCurrent ? (
          <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-primary" />
        ) : null}
        <DeviceInfo session={session} />
      </td>
      <td className="px-4 py-3.5">
        <span
          title={session.sessionFamilyId}
          className="font-mono text-[12px] text-muted-foreground"
        >
          {truncateId(session.sessionFamilyId)}
        </span>
      </td>
      <td className="px-4 py-3.5 font-mono text-[12px] text-muted-foreground">
        {session.createdAt}
      </td>
      <td className="px-4 py-3.5 font-mono text-[12px] text-muted-foreground">
        {session.lastActive}
      </td>
      <td className="px-4 py-3.5">
        <SessionStatus status={session.status} />
      </td>
      <td className="py-3.5 pr-6 pl-4 text-right">
        {session.isCurrent ? (
          <ThisDeviceBadge />
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRevoke?.(session.id)}
            className="revoke-button text-muted-foreground"
          >
            <X aria-hidden />
            Revoke
          </Button>
        )}
      </td>
    </tr>
  )
}

/** Compact card used on small screens where a table would overflow. */
export function SessionCard({ session, onRevoke }: SessionRowProps) {
  return (
    <div
      className={cn(
        'relative rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-150 ease-in-out hover:border-white/[0.14] hover:bg-white/[0.05]',
        session.isCurrent && 'border-primary/20 bg-primary/[0.05] hover:border-primary/20 hover:bg-primary/[0.08]',
      )}
    >
      {session.isCurrent ? (
        <span aria-hidden className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-primary" />
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <DeviceInfo session={session} />
        {session.isCurrent ? <ThisDeviceBadge /> : <SessionStatus status={session.status} />}
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-2 text-[12px]">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted-foreground">Session Family ID</dt>
          <dd
            title={session.sessionFamilyId}
            className="truncate font-mono text-muted-foreground"
          >
            {truncateId(session.sessionFamilyId)}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted-foreground">Created</dt>
          <dd className="font-mono text-muted-foreground">{session.createdAt}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted-foreground">Last active</dt>
          <dd className="font-mono text-muted-foreground">{session.lastActive}</dd>
        </div>
      </dl>

      {!session.isCurrent ? (
        <div className="mt-4 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRevoke?.(session.id)}
            className="revoke-button text-muted-foreground"
          >
            <X aria-hidden />
            Revoke
          </Button>
        </div>
      ) : null}
    </div>
  )
}
