import { FileText, Clock, Shield, Lock, type LucideIcon } from 'lucide-react'

interface QuickStat {
  id: string
  label: string
  value: string
  change: string
  icon: LucideIcon
  accent: string
}

const stats: QuickStat[] = [
  {
    id: 'total-documents',
    label: 'Total Documents',
    value: '142',
    change: '+12 this week',
    icon: FileText,
    accent: 'text-primary',
  },
  {
    id: 'pending-reviews',
    label: 'Pending Reviews',
    value: '12',
    change: '3 urgent',
    icon: Clock,
    accent: 'text-warning',
  },
  {
    id: 'active-sessions',
    label: 'Active Sessions',
    value: '3',
    change: '1 rotated',
    icon: Shield,
    accent: 'text-success',
  },
  {
    id: 'security-score',
    label: 'Security Score',
    value: '98/100',
    change: 'Excellent',
    icon: Lock,
    accent: 'text-accent',
  },
]

export function QuickStats() {
  return (
    <section aria-labelledby="quick-stats-heading">
      <h2 id="quick-stats-heading" className="sr-only">
        Workspace stats
      </h2>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.id} className="panel card-lift p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex size-8 items-center justify-center rounded-[9px] border border-white/10 bg-white/[0.05]">
                  <Icon aria-hidden className={`size-4 ${stat.accent}`} />
                </div>
              </div>

              <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                {stat.label}
              </p>
              <p className="mt-1.5 font-mono text-[22px] leading-none font-medium tracking-tight text-foreground">
                {stat.value}
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{stat.change}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
