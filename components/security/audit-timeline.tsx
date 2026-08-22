import type { AuditEvent as AuditEventType } from '@/lib/audit-data'
import { AuditEvent } from '@/components/security/audit-event'

interface AuditTimelineProps {
  events: AuditEventType[]
}

export function AuditTimeline({ events }: AuditTimelineProps) {
  return (
    <ol className="flex flex-col">
      {events.map((event, index) => (
        <AuditEvent
          key={event.id}
          event={event}
          index={index}
          isLast={index === events.length - 1}
        />
      ))}
    </ol>
  )
}
