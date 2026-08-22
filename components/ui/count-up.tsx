'use client'

import { useEffect, useState } from 'react'
import { animate, useReducedMotion } from 'motion/react'

import { EASE_IN_OUT } from '@/lib/motion'

interface CountUpProps {
  /** Final value to count to. */
  to: number
  /** Static text appended after the number, e.g. "/100". */
  suffix?: string
  /** Seconds. */
  duration: number
  /** Seconds. */
  delay?: number
}

/**
 * Counts from 0 up to `to`. Renders 0 on the server and on first paint so the
 * markup hydrates cleanly, then animates once mounted. Users who prefer
 * reduced motion get the final value immediately.
 */
export function CountUp({ to, suffix = '', duration, delay = 0 }: CountUpProps) {
  const prefersReducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(to)
      return
    }

    const controls = animate(0, to, {
      duration,
      delay,
      ease: EASE_IN_OUT,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })

    return () => controls.stop()
  }, [to, duration, delay, prefersReducedMotion])

  return (
    <>
      {display}
      {suffix}
    </>
  )
}
