import { ProgressRing } from '@/components/ui/progress-ring'
import { AnimatedScore } from '@/components/security/animated-score'
import type { SecurityMetric } from '@/lib/mock-data'

export function StatCard({ metric }: { metric: SecurityMetric }) {
  const Icon = metric.icon

  return (
    <div className="panel card-lift p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-8 items-center justify-center rounded-[9px] border border-white/10 bg-white/[0.05]">
          <Icon aria-hidden className="size-4 text-primary" />
        </div>
        {metric.progress !== undefined ? (
          <ProgressRing value={metric.progress} label={metric.label} />
        ) : null}
      </div>

      <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
        {metric.label}
      </p>
      <p className="mt-1.5 font-mono text-[22px] leading-none font-medium tracking-tight text-foreground">
        {metric.id === 'security-score' ? <AnimatedScore /> : metric.value}
      </p>
      <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{metric.detail}</p>
    </div>
  )
}
