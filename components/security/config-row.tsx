import type { SecurityConfigItem } from '@/lib/security-config-data'
import { ConfigBadge } from '@/components/security/config-badge'
import { ConfigStatus } from '@/components/security/config-status'

interface ConfigRowProps {
  item: SecurityConfigItem
}

/** Single read-only configuration row: icon, label + value, status. */
export function ConfigRow({ item }: ConfigRowProps) {
  const Icon = item.icon

  return (
    <div className="flex items-start gap-3 border-b border-white/[0.06] py-3.5 last:border-b-0 sm:items-center sm:gap-4">
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary/70 sm:mt-0" />

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
        <span className="text-[13px] leading-5 text-muted-foreground sm:w-44 sm:shrink-0">
          {item.label}
        </span>
        <span className="flex min-w-0">
          <ConfigBadge value={item.value} />
        </span>
      </div>

      <ConfigStatus status={item.status} />
    </div>
  )
}
