import { AppShell } from '@/components/layout/app-shell'
import { PageHeader } from '@/components/layout/page-header'
import { QuickStats } from '@/components/dashboard/quick-stats'
import { RecentDocuments } from '@/components/dashboard/recent-documents'
import { SecurityStatusWidget } from '@/components/dashboard/security-status-widget'
import { ActivityChart } from '@/components/dashboard/activity-chart'

export default function DashboardPage() {
  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/' }, { label: 'Dashboard' }]}>
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Dashboard"
          subtitle="Overview of your workspace activity and document workflows."
        />

        <QuickStats />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentDocuments />
          </div>
          <div className="lg:col-span-1">
            <SecurityStatusWidget />
          </div>
        </div>

        <ActivityChart />
      </div>
    </AppShell>
  )
}
