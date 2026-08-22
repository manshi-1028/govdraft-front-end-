'use client'

import { motion } from 'motion/react'

import { ProgressRing } from '@/components/ui/progress-ring'
import { CountUp } from '@/components/ui/count-up'
import { EASE_OUT, enter, staggerDelay } from '@/lib/motion'
import type { SecurityMetric } from '@/lib/mock-data'

/** Splits "98/100" into its leading number and the trailing "/100". */
function splitValue(value: string) {
  const match = value.match(/^(\d+)(.*)$/)
  if (!match) return null
  return { number: Number(match[1]), suffix: match[2] }
}

export function StatCard({ metric, index = 0 }: { metric: SecurityMetric; index?: number }) {
  const Icon = metric.icon
  /* Only the metric with a ring counts up, so the two stay in sync. */
  const counted = metric.progress !== undefined ? splitValue(metric.value) : null

  return (
    /*
     * The animated wrapper is intentionally separate from the `card-lift`
     * element: Motion writes an inline transform, which would otherwise
     * override the hover lift defined in CSS.
     */
    <motion.div
      initial={{ opacity: 0, y: enter.card.y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: enter.card.duration,
        ease: EASE_OUT,
        delay: staggerDelay(index, enter.card),
      }}
    >
      <div className="panel card-lift h-full p-4">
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
          {counted ? (
            <CountUp
              to={counted.number}
              suffix={counted.suffix}
              duration={enter.ring.duration}
              delay={enter.ring.delay}
            />
          ) : (
            metric.value
          )}
        </p>
        <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{metric.detail}</p>
      </div>
    </motion.div>
  )
}
