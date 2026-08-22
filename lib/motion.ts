/**
 * Shared entrance-animation tokens for the Security page.
 *
 * Everything is deliberately calm: short durations, small offsets, no springs.
 * Durations are in seconds (Motion's unit); the comments give the ms values.
 *
 * Reduced motion is handled globally by `<MotionPage>`, which wraps the page in
 * `<MotionConfig reducedMotion="user">` so transform offsets are dropped for
 * users with `prefers-reduced-motion: reduce` while opacity fades remain.
 */

export const EASE_OUT = 'easeOut' as const
export const EASE_IN_OUT = 'easeInOut' as const

export const enter = {
  /** Whole main content area: 400ms fade + 12px rise. */
  page: { duration: 0.4, y: 12 },
  /** Security Overview stat cards: 350ms each, 80ms apart, 16px rise. */
  card: { duration: 0.35, base: 0.1, step: 0.08, y: 16 },
  /** Security score ring + count-up: 1000ms, starts as the cards settle. */
  ring: { duration: 1, delay: 0.45 },
  /** Section headers/panels: 400ms fade + 12px rise, sequenced down the page. */
  section: { duration: 0.4, y: 12 },
  /** Session table rows: 300ms each, 40ms apart, 8px slide from the left. */
  row: { duration: 0.3, base: 0.55, step: 0.04, x: -8 },
  /** Audit timeline events: 350ms each, 60ms apart, 12px slide from the left. */
  event: { duration: 0.35, base: 0.7, step: 0.06, x: -12 },
} as const

/** Per-section start times, so sections cascade in reading order. */
export const sectionDelay = {
  activeSessions: 0.45,
  auditActivity: 0.6,
  securityConfiguration: 0.8,
} as const

/** Delay for the nth item in a staggered list. */
export function staggerDelay(index: number, { base, step }: { base: number; step: number }) {
  return base + index * step
}
