import { Button } from '@/components/ui/button'
import { auditEvents } from '@/lib/audit-data'
import { AuditTimeline } from '@/components/security/audit-timeline'

export function AuditActivity() {
  return (
    <section aria-labelledby="audit-activity-heading" className="flex flex-col gap-4">
      <div className="max-w-xl">
        <h2
          id="audit-activity-heading"
          className="text-[15px] leading-6 font-medium tracking-tight text-foreground"
        >
          Audit Activity
        </h2>
        <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
          Recent security and authentication events across your workspace.
        </p>
      </div>

      <div className="panel p-6">
        <AuditTimeline events={auditEvents} />

        <div className="flex justify-center border-t border-white/[0.07] pt-4">
          <Button
            variant="ghost"
            size="sm"
            className="subtle-button"
          >
            Load more events
          </Button>
        </div>
      </div>
    </section>
  )
}
