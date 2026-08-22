import { Panel, PanelContent, PanelDescription, PanelFooter, PanelHeader, PanelTitle } from '@/components/ui/panel'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { auditEvents, type AuditEvent } from '@/lib/mock-data'

const severityTone: Record<AuditEvent['severity'], 'neutral' | 'brand' | 'warning' | 'danger'> = {
  info: 'neutral',
  notice: 'brand',
  warning: 'warning',
  critical: 'danger',
}

export function AuditActivity() {
  return (
    <Panel aria-labelledby="audit-activity-heading">
      <PanelHeader>
        <div>
          <PanelTitle id="audit-activity-heading">Audit activity</PanelTitle>
          <PanelDescription>Immutable record of security-relevant events in this workspace.</PanelDescription>
        </div>
        <Button variant="outline" size="sm">
          Export log
        </Button>
      </PanelHeader>
      <PanelContent className="p-0">
        <ul className="divide-y divide-white/[0.05]">
          {auditEvents.map((event) => (
            <li key={event.id} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:gap-4">
              <StatusPill tone={severityTone[event.severity]} className="w-fit shrink-0">
                {event.severity}
              </StatusPill>
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-[12px] text-foreground">{event.action}</p>
                <p className="mt-1 truncate text-[12px] text-muted-foreground">
                  {event.actor} → {event.target}
                </p>
              </div>
              <div className="shrink-0 text-left sm:text-right">
                <p className="font-mono text-[11px] text-muted-foreground">{event.timestamp}</p>
                <p className="mt-1 font-mono text-[10px] text-muted-foreground/60">{event.id}</p>
              </div>
            </li>
          ))}
        </ul>
      </PanelContent>
      <PanelFooter>
        <p className="text-[12px] text-muted-foreground">Retained for 7 years per agency policy.</p>
        <Button variant="ghost" size="sm">
          View all events
        </Button>
      </PanelFooter>
    </Panel>
  )
}
