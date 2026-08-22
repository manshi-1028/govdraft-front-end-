'use client'

import type { ReactNode } from 'react'
import { motion } from 'motion/react'

import { EASE_OUT, enter } from '@/lib/motion'

interface MotionSectionProps {
  children: ReactNode
  /** id of the heading that labels this section. */
  labelledBy: string
  /** Seconds to wait before entering, so sections cascade down the page. */
  delay: number
  className?: string
}

/**
 * Drop-in replacement for a `<section aria-labelledby>` that fades and rises
 * into place. Renders the same single element, so layout is unchanged.
 */
export function MotionSection({ children, labelledBy, delay, className }: MotionSectionProps) {
  return (
    <motion.section
      aria-labelledby={labelledBy}
      className={className}
      initial={{ opacity: 0, y: enter.section.y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: enter.section.duration, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.section>
  )
}
