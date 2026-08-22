import { AppShell } from '@/components/layout/app-shell'
import { PageHeader } from '@/components/layout/page-header'
import { SecurityOverview } from '@/components/security/security-overview'
import { SecurityConfiguration } from '@/components/security/security-configuration'
import { ActiveSessions } from '@/components/sessions/active-sessions'
import { AuditActivity } from '@/components/audit/audit-activity'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'

export default function SecurityPage() {
  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/' }, { label: 'Security' }]}>
      <div className="flex flex-col gap-8">
        <PageHeader
          title="Security"
          subtitle="Manage authentication, sessions, security controls, and audit activity."
          meta={
            <>
              <StatusPill tone="brand">Workspace policy v4.2</StatusPill>
              <StatusPill tone="neutral">Last review 21 Aug 2026</StatusPill>
            </>
          }
          actions={
            <>
              <Button variant="outline" size="lg" className="h-10 px-4 text-[13px]">
                Download report
              </Button>
              <Button variant="brand" size="lg" className="h-10 px-4 text-[13px]">
                Run security check
              </Button>
            </>
          }
        />

        <SecurityOverview />
        <ActiveSessions />
        <AuditActivity />
        <SecurityConfiguration />
      </div>
    </AppShell>
  )
}
