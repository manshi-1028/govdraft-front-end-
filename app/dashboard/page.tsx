import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Lock,
  PencilRuler,
  ShieldCheck,
} from 'lucide-react'
import { AppShell } from '@/components/layout/app-shell'
import { PageHeader } from '@/components/layout/page-header'
import { SecurityOverview } from '@/components/security/security-overview'
import { currentUser } from '@/lib/mock-data'

const recentDocuments = [
  { id: '1', name: 'classified-budget-2026.pdf', status: 'Under Review', updatedAt: '2h ago' },
  { id: '2', name: 'infrastructure-proposal-v3.docx', status: 'Draft', updatedAt: '5h ago' },
  { id: '3', name: 'security-audit-q3.pdf', status: 'Approved', updatedAt: 'Yesterday' },
  { id: '4', name: 'personnel-roster-aug.xlsx', status: 'Approved', updatedAt: '2d ago' },
]

const securityChecklist = [
  { label: 'Two-factor authentication', done: true },
  { label: 'Login notifications enabled', done: true },
  { label: 'Session timeout configured', done: true },
  { label: 'Hardware security key', done: false },
]

const activity = [
  { day: 'Mon', value: 42 },
  { day: 'Tue', value: 68 },
  { day: 'Wed', value: 55 },
  { day: 'Thu', value: 81 },
  { day: 'Fri', value: 73 },
  { day: 'Sat', value: 24 },
  { day: 'Sun', value: 38 },
]

export default function DashboardPage() {
  const maxActivity = Math.max(...activity.map((a) => a.value))

  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/dashboard' }, { label: 'Dashboard' }]}>
      <div className="flex flex-col gap-6">
        <PageHeader
          title={`Welcome back, ${currentUser.name.split(' ')[0]}`}
          subtitle="Here's an overview of your workspace activity, documents, and security posture."
        />

        <SecurityOverview />

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Recent documents */}
          <section aria-labelledby="recent-docs-heading" className="lg:col-span-2">
            <div className="panel flex h-full flex-col p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2
                    id="recent-docs-heading"
                    className="text-[15px] leading-6 font-medium tracking-tight text-foreground"
                  >
                    Recent Documents
                  </h2>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    Latest activity across your document workspace.
                  </p>
                </div>
                <Link
                  href="/documents"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary transition-colors hover:text-primary/80"
                >
                  View all <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>

              <ul className="flex flex-col divide-y divide-white/[0.06]">
                {recentDocuments.map((doc) => (
                  <li key={doc.id} className="flex items-center gap-3 py-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-[9px] border border-white/10 bg-white/[0.05]">
                      <FileText aria-hidden className="size-4 text-primary" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-foreground">
                        {doc.name}
                      </span>
                      <span className="block text-[11px] text-muted-foreground">
                        Updated {doc.updatedAt}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
                      {doc.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Security status widget */}
          <section aria-labelledby="security-status-heading">
            <div className="panel flex h-full flex-col p-6">
              <div className="flex items-center gap-2">
                <ShieldCheck aria-hidden className="size-4 text-primary" />
                <h2
                  id="security-status-heading"
                  className="text-[15px] leading-6 font-medium tracking-tight text-foreground"
                >
                  Security Status
                </h2>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                3 of 4 recommended controls active.
              </p>

              <ul className="mt-4 flex flex-1 flex-col gap-3">
                {securityChecklist.map((item) => (
                  <li key={item.label} className="flex items-center gap-2.5">
                    {item.done ? (
                      <CheckCircle2 aria-hidden className="size-4 text-success" />
                    ) : (
                      <Lock aria-hidden className="size-4 text-warning" />
                    )}
                    <span
                      className={
                        item.done
                          ? 'text-[13px] text-foreground'
                          : 'text-[13px] text-muted-foreground'
                      }
                    >
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/security"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-primary transition-colors hover:text-primary/80"
              >
                Review security <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </div>
          </section>
        </div>

        {/* Activity chart */}
        <section aria-labelledby="activity-heading">
          <div className="panel p-6">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h2
                  id="activity-heading"
                  className="text-[15px] leading-6 font-medium tracking-tight text-foreground"
                >
                  Weekly Activity
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                  Document and security events over the last 7 days.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <PencilRuler aria-hidden className="size-3.5 text-primary" />
                381 events
              </span>
            </div>

            <div className="flex h-44 items-end gap-3">
              {activity.map((point) => (
                <div key={point.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="gradient-brand w-full rounded-t-md"
                      style={{ height: `${(point.value / maxActivity) * 100}%` }}
                      title={`${point.value} events`}
                    />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
                    {point.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  )
}
