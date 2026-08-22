import { securityMetrics, type SecurityMetric } from '@/lib/mock-data'
import { StatusPill } from '@/components/ui/status-pill'
import { cn } from '@/lib/utils'

const accentBar: Record<SecurityMetric['tone'], string> = {
  brand: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-destructive',
}

function MetricCard({ metric }: { metric: SecurityMetric }) {
  return (
    <div className="panel relative overflow-hidden p-6">
      <span
        aria-hidden
        className={cn('absolute inset-x-0 top-0 h-px opacity-60', accentBar[metric.tone])}
      />
      <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
        {metric.label}
      </p>
      <p className="mt-4 font-mono text-3xl leading-none font-medium tracking-tight text-foreground">
        {metric.value}
      </p>
      <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">{metric.detail}</p>
    </div>
  )
}

export function SecurityOverview() {
  return (
    <section aria-labelledby="security-overview-heading">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id="security-overview-heading" className="text-[15px] font-medium tracking-tight text-foreground">
          Security overview
        </h2>
        <StatusPill tone="brand">Updated 2m ago</StatusPill>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {securityMetrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
    </section>
  )
}
