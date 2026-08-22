import type * as React from 'react'
import { cn } from '@/lib/utils'

function Panel({ className, ...props }: React.ComponentProps<'section'>) {
  return <section className={cn('panel', className)} {...props} />
}

function PanelHeader({ className, ...props }: React.ComponentProps<'header'>) {
  return (
    <header
      className={cn(
        'flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] px-6 py-5',
        className,
      )}
      {...props}
    />
  )
}

function PanelTitle({ className, ...props }: React.ComponentProps<'h2'>) {
  return (
    <h2
      className={cn('text-[15px] leading-6 font-medium tracking-tight text-foreground', className)}
      {...props}
    />
  )
}

function PanelDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p className={cn('mt-1 text-[13px] leading-relaxed text-muted-foreground', className)} {...props} />
  )
}

function PanelContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('p-6', className)} {...props} />
}

function PanelFooter({ className, ...props }: React.ComponentProps<'footer'>) {
  return (
    <footer
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] px-6 py-4',
        className,
      )}
      {...props}
    />
  )
}

export { Panel, PanelHeader, PanelTitle, PanelDescription, PanelContent, PanelFooter }
