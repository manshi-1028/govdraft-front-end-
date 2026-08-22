import type { ReactNode } from 'react'
import { Sidebar } from '@/components/layout/sidebar'
import { Topbar } from '@/components/layout/topbar'

interface AppShellProps {
  breadcrumb: { label: string; href?: string }[]
  children: ReactNode
}

export function AppShell({ breadcrumb, children }: AppShellProps) {
  return (
    <div className="relative flex min-h-dvh">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="grid-lines absolute inset-0 opacity-30" />
        <div className="absolute -top-40 -left-32 size-[36rem] rounded-full bg-primary/6 blur-[150px]" />
        <div className="absolute -top-52 right-0 size-[32rem] rounded-full bg-accent/6 blur-[160px]" />
        <div className="absolute top-1/3 right-1/4 size-[26rem] rounded-full bg-aurora/4 blur-[170px]" />
      </div>

      <Sidebar />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <Topbar breadcrumb={breadcrumb} />
        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
