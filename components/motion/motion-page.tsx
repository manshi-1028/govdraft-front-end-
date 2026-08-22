'use client'

import type { ReactNode } from 'react'
import { MotionConfig, motion } from 'motion/react'

import { EASE_OUT, enter } from '@/lib/motion'

interface MotionPageProps {
  children: ReactNode
  className?: string
}

/**
 * Fades the main content area in on mount and provides the reduced-motion
 * context for every animation nested inside it.
 *
 * `reducedMotion="user"` reads `prefers-reduced-motion: reduce` and strips
 * transform/layout animations for those users, leaving only opacity fades.
 */
export function MotionPage({ children, className }: MotionPageProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: enter.page.y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: enter.page.duration, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
