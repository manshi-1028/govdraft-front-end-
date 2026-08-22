import { AppShell } from '@/components/layout/app-shell'
import { PageHeader } from '@/components/layout/page-header'
import { SecurityOverview } from '@/components/security/security-overview'
import { ActiveSessions } from '@/components/security/active-sessions'
import { AuditActivity } from '@/components/security/audit-activity'
import { SecurityConfiguration } from '@/components/security/security-configuration'
import { MotionPage } from '@/components/motion/motion-page'

export default function SecurityPage() {
  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/' }, { label: 'Security' }]}>
      <MotionPage className="flex flex-col gap-6">
        <PageHeader
          title="Security"
          subtitle="Manage authentication, sessions, security controls, and audit activity."
        />

        <SecurityOverview />

        <ActiveSessions />

        <AuditActivity />

        <SecurityConfiguration />
      </MotionPage>
    </AppShell>
  )
}
