import type { SessionStatus as SessionStatusType } from '@/lib/sessions-data'

const statusConfig: Record<SessionStatusType, { label: string; dot: string; text: string }> = {
  active: {
    label: 'Active',
    dot: 'bg-success',
    text: 'text-foreground',
  },
}

export function SessionStatus({ status }: { status: SessionStatusType }) {
  const config = statusConfig[status]

  return (
    <span className="inline-flex items-center gap-2 text-[12px]">
      <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${config.dot}`} />
      <span className={config.text}>{config.label}</span>
    </span>
  )
}
