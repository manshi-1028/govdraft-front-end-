import { Check } from 'lucide-react'

import type { ConfigStatusKind } from '@/lib/security-config-data'

const statusConfig: Record<ConfigStatusKind, { label: string }> = {
  ok: { label: 'Compliant' },
}

/** Subtle compliance indicator for a configuration row. */
export function ConfigStatus({ status }: { status: ConfigStatusKind }) {
  const config = statusConfig[status]

  return (
    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-success/25 bg-success/10">
      <Check aria-hidden className="size-3 text-success/80" strokeWidth={2.5} />
      <span className="sr-only">{config.label}</span>
    </span>
  )
}
