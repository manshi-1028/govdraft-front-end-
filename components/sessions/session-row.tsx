import { Laptop, Smartphone, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import type { Session } from '@/lib/mock-data'

function DeviceIcon({ session }: { session: Session }) {
  if (!session.trusted) return <ShieldAlert aria-hidden className="size-4 text-destructive" />
  if (session.device.toLowerCase().includes('iphone'))
    return <Smartphone aria-hidden className="size-4 text-muted-foreground" />
  return <Laptop aria-hidden className="size-4 text-muted-foreground" />
}

export function SessionRow({ session }: { session: Session }) {
  return (
    <li className="flex flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 gap-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.04]">
          <DeviceIcon session={session} />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-[13px] font-medium text-foreground">{session.device}</p>
            {session.current ? <StatusPill tone="success">This device</StatusPill> : null}
            {!session.trusted ? <StatusPill tone="danger">Unrecognized</StatusPill> : null}
          </div>
          <p className="mt-1 text-[12px] text-muted-foreground">
            {session.client} · {session.location}
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-muted-foreground/70">
            {session.id} · {session.ip}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 pl-11 sm:pl-0">
        <span className="font-mono text-[11px] text-muted-foreground">{session.lastActive}</span>
        <Button
          variant={session.trusted ? 'outline' : 'destructive'}
          size="sm"
          disabled={session.current}
          aria-label={`Revoke session ${session.id}`}
        >
          Revoke
        </Button>
      </div>
    </li>
  )
}
