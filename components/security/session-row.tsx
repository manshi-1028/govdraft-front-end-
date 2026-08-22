'use client'

import { X } from 'lucide-react'
import { motion } from 'motion/react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { truncateId, type Session } from '@/lib/sessions-data'
import { DeviceInfo } from '@/components/security/device-info'
import { SessionStatus } from '@/components/security/session-status'
import { EASE_OUT, enter, staggerDelay } from '@/lib/motion'

interface SessionRowProps {
  session: Session
  /** Position in the list, used to stagger the entrance. */
  index?: number
  /** Reserved for later: revoking a session. No-op for now. */
  onRevoke?: (id: string) => void
}

/** Shared entrance for a session row/card at position `index`. */
function rowEntrance(index: number) {
  return {
    initial: { opacity: 0, x: enter.row.x },
    animate: { opacity: 1, x: 0 },
    transition: {
      duration: enter.row.duration,
      ease: EASE_OUT,
      delay: staggerDelay(index, enter.row),
    },
  }
}

function ThisDeviceBadge() {
  return (
    <span className="inline-flex items-center rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-primary uppercase">
      This Device
    </span>
  )
}

/** Desktop table row. */
export function SessionRow({ session, index = 0, onRevoke }: SessionRowProps) {
  return (
    <motion.tr
      {...rowEntrance(index)}
      className={cn(
        'group/row border-b border-white/[0.06] transition-colors last:border-b-0 hover:bg-white/[0.02]',
        session.isCurrent && 'bg-primary/[0.04]',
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
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <X aria-hidden />
            Revoke
          </Button>
        )}
      </td>
    </motion.tr>
  )
}

/** Compact card used on small screens where a table would overflow. */
export function SessionCard({ session, index = 0, onRevoke }: SessionRowProps) {
  return (
    <motion.div
      {...rowEntrance(index)}
      className={cn(
        'relative rounded-xl border border-white/[0.07] bg-white/[0.02] p-4',
        session.isCurrent && 'border-primary/20 bg-primary/[0.05]',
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
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <X aria-hidden />
            Revoke
          </Button>
        </div>
      ) : null}
    </motion.div>
  )
}
