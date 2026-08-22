'use client'

import { motion } from 'motion/react'

import { type AuditEvent as AuditEventType, dotColorClass } from '@/lib/audit-data'
import { cn } from '@/lib/utils'
import { EASE_OUT, enter, staggerDelay } from '@/lib/motion'

interface AuditEventProps {
  event: AuditEventType
  /** Whether this is the last event (hides the connecting line). */
  isLast?: boolean
  /** Position in the timeline, used to stagger the entrance. */
  index?: number
}

/**
 * Renders `text`, wrapping any occurrence of `mono` in a monospace span so
 * IPs, session family IDs, and filenames read as technical values.
 */
function withMono(text: string, mono?: string) {
  if (!mono || !text.includes(mono)) return text

  const [before, after] = text.split(mono)
  return (
    <>
      {before}
      <span className="font-mono text-foreground/90">{mono}</span>
      {after}
    </>
  )
}

export function AuditEvent({ event, isLast, index = 0 }: AuditEventProps) {
  return (
    <motion.li
      className="relative flex gap-4"
      initial={{ opacity: 0, x: enter.event.x }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: enter.event.duration,
        ease: EASE_OUT,
        delay: staggerDelay(index, enter.event),
      }}
    >
      {/* Dot + connecting line */}
      <div className="flex flex-col items-center pt-1">
        <span
          className={cn('size-2 shrink-0 rounded-full', dotColorClass[event.dot])}
          aria-hidden
        />
        {!isLast ? (
          <span className="mt-1 w-px flex-1 bg-white/10" aria-hidden />
        ) : null}
      </div>

      {/* Middle: title + detail, Right: timestamp */}
      <div className="flex flex-1 flex-col gap-1 pb-6 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="text-[13px] leading-5 text-foreground">
            <span className="mr-2 font-mono text-[10px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
              {event.category}
            </span>
            {withMono(event.title, event.mono)}
          </p>
          <p className="mt-0.5 truncate text-[12px] leading-relaxed text-muted-foreground">
            {withMono(event.detail, event.mono)}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums sm:text-right">
          {event.timestamp}
        </span>
      </div>
    </motion.li>
  )
}
