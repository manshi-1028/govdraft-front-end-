'use client'

import { useState } from 'react'

type ActivityPoint = { day: string; value: number }

interface WeeklyActivityChartProps {
  data: ActivityPoint[]
}

export function WeeklyActivityChart({ data }: WeeklyActivityChartProps) {
  const [activeDay, setActiveDay] = useState<string | null>(null)
  const maxValue = Math.max(...data.map((point) => point.value))

  return (
    <div className="flex h-44 items-end gap-2 sm:gap-3">
      {data.map((point) => {
        const isActive = activeDay === point.day
        // Reserve headroom so the tallest bar's value label stays inside the card.
        const heightPercent = (point.value / maxValue) * 82

        return (
          <div
            key={point.day}
            className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
            onMouseEnter={() => setActiveDay(point.day)}
            onMouseLeave={() => setActiveDay(null)}
          >
            <div className="relative flex w-full flex-1 items-end justify-center">
              {/* Tooltip */}
              <div
                role="tooltip"
                aria-hidden={!isActive}
                className={`pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-md border border-white/10 bg-popover px-2 py-1 font-mono text-[10px] whitespace-nowrap text-popover-foreground shadow-lg transition-opacity duration-150 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {point.value} events
              </div>

              {/* Value label */}
              <span
                className={`absolute left-1/2 -translate-x-1/2 font-mono text-[10px] tabular-nums transition-colors duration-150 ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}
                style={{ bottom: `calc(${heightPercent}% + 6px)` }}
              >
                {point.value}
              </span>

              <div
                className="w-full rounded-t-md transition-all duration-200"
                style={{
                  height: `${heightPercent}%`,
                  minHeight: '8px',
                  backgroundImage:
                    'linear-gradient(to top, color-mix(in oklab, var(--primary) 35%, transparent), var(--primary))',
                  filter: isActive ? 'brightness(1.35)' : 'brightness(1)',
                  boxShadow: isActive
                    ? '0 0 18px -2px color-mix(in oklab, var(--primary) 55%, transparent)'
                    : 'none',
                }}
              />
            </div>

            <span
              className={`font-mono text-[10px] tracking-[0.08em] uppercase transition-colors duration-150 ${
                isActive ? 'text-foreground' : 'text-muted-foreground'
              }`}
            >
              {point.day}
            </span>
          </div>
        )
      })}
    </div>
  )
}
