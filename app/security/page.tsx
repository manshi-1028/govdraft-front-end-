import { AppShell } from '@/components/layout/app-shell'
import { PageHeader } from '@/components/layout/page-header'
import { SecurityOverview } from '@/components/security/security-overview'
import { ActiveSessionsInteractive } from '@/components/security/active-sessions-interactive'
import { AuditActivity } from '@/components/security/audit-activity'

export default function SecurityPage() {
  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/dashboard' }, { label: 'Security' }]}>
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Security"
          subtitle="Manage authentication, sessions, security controls, and audit activity."
        />

        <SecurityOverview />

        <ActiveSessionsInteractive />

        <AuditActivity />
      </div>
    </AppShell>
  )
}
