'use client'

import { motion, useReducedMotion } from 'motion/react'

import { EASE_IN_OUT, enter } from '@/lib/motion'

interface ProgressRingProps {
  value: number
  label: string
  size?: number
  /** Seconds to wait before the ring starts drawing. */
  delay?: number
}

export function ProgressRing({
  value,
  label,
  size = 40,
  delay = enter.ring.delay,
}: ProgressRingProps) {
  const prefersReducedMotion = useReducedMotion()
  const stroke = 4
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.min(Math.max(value, 0), 100)
  const offset = circumference * (1 - clamped / 100)

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`${label}: ${value}%`}
      className="shrink-0 -rotate-90"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        strokeWidth={stroke}
        className="stroke-white/15"
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        strokeWidth={stroke}
        strokeLinecap="butt"
        strokeDasharray={circumference}
        /* Draws from an empty ring up to `value`. */
        initial={prefersReducedMotion ? false : { strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: enter.ring.duration, ease: EASE_IN_OUT, delay }
        }
        className="stroke-primary"
      />
    </svg>
  )
}
