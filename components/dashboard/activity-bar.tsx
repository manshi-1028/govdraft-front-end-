interface ActivityBarProps {
  day: string
  value: number
  max: number
}

export function ActivityBar({ day, value, max }: ActivityBarProps) {
  const heightPct = Math.round((value / max) * 100)

  return (
    <div className="group flex flex-1 flex-col items-center gap-2">
      <div className="relative flex h-40 w-full items-end justify-center">
        <div
          className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full rounded-md border border-white/[0.08] bg-popover px-2 py-1 font-mono text-[10px] text-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
          role="tooltip"
        >
          {value}
        </div>
        <div
          className="w-full max-w-8 rounded-t-md bg-gradient-to-t from-primary/30 to-primary/70 transition-all duration-200 group-hover:from-primary/50 group-hover:to-primary"
          style={{ height: `${heightPct}%` }}
        />
      </div>
      <span className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
        {day}
      </span>
    </div>
  )
}
