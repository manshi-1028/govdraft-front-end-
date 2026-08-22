import { Globe, Monitor, Smartphone, type LucideIcon } from 'lucide-react'

import type { Session } from '@/lib/sessions-data'

/** Mobile operating systems get a phone glyph; everything else a browser globe. */
const mobileOperatingSystems = new Set(['iPhone', 'iPad', 'Android'])

function resolveIcon(session: Session): LucideIcon {
  if (mobileOperatingSystems.has(session.os)) return Smartphone
  if (session.browser === 'Safari') return Monitor
  return Globe
}

export function DeviceInfo({ session }: { session: Session }) {
  const Icon = resolveIcon(session)

  return (
    <div className="flex items-center gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-[9px] border border-white/10 bg-white/[0.05]">
        <Icon aria-hidden className="size-4 text-muted-foreground" />
      </div>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[13px] font-medium text-foreground">{session.browser}</p>
        <p className="mt-0.5 font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
          {session.os}
        </p>
      </div>
    </div>
  )
}
