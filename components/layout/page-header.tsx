import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle: string
  meta?: ReactNode
  actions?: ReactNode
}

export function PageHeader({ title, subtitle, meta, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-xl">
        {meta ? <div className="mb-4 flex flex-wrap items-center gap-2">{meta}</div> : null}
        <h1 className="text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="mt-3 text-[14px] leading-relaxed text-pretty text-muted-foreground">{subtitle}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </div>
  )
}
