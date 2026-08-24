import type * as React from 'react'
import { cn } from '@/lib/utils'

type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger'

const toneStyles: Record<Tone, string> = {
  neutral: 'border-border bg-foreground/[0.04] text-muted-foreground',
  brand: 'border-primary/25 bg-primary/10 text-primary',
  success: 'border-success/25 bg-success/10 text-success',
  warning: 'border-warning/25 bg-warning/10 text-warning',
  danger: 'border-destructive/25 bg-destructive/10 text-destructive',
}

const dotStyles: Record<Tone, string> = {
  neutral: 'bg-muted-foreground',
  brand: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-destructive',
}

interface StatusPillProps extends React.ComponentProps<'span'> {
  tone?: Tone
  dot?: boolean
  pulse?: boolean
}

export function StatusPill({
  className,
  tone = 'neutral',
  dot = false,
  pulse = false,
  children,
  ...props
}: StatusPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-md border px-2 py-1 text-[11px] font-medium tracking-wide uppercase',
        toneStyles[tone],
        className,
      )}
      {...props}
    >
      {dot ? (
        <span className="relative flex size-1.5">
          {pulse ? (
            <span
              className={cn('absolute inline-flex size-full animate-ping rounded-full opacity-70', dotStyles[tone])}
            />
          ) : null}
          <span className={cn('relative inline-flex size-1.5 rounded-full', dotStyles[tone])} />
        </span>
      ) : null}
      {children}
    </span>
  )
}
