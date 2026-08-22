import { AppShell } from '@/components/layout/app-shell'
import { PageHeader } from '@/components/layout/page-header'
import { SecurityOverview } from '@/components/security/security-overview'

export default function SecurityPage() {
  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/' }, { label: 'Security' }]}>
      <div className="flex flex-col gap-8">
        <PageHeader
          title="Security"
          subtitle="Manage authentication, sessions, security controls, and audit activity."
        />

        <SecurityOverview />
      </div>
    </AppShell>
  )
}
