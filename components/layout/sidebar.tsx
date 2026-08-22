import { Lock } from 'lucide-react'
import { Brand } from '@/components/layout/brand'
import { SidebarNav } from '@/components/layout/sidebar-nav'
import { currentUser } from '@/lib/mock-data'

function ComplianceCard() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center gap-2">
        <Lock aria-hidden className="size-3.5 text-primary" />
        <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
          FedRAMP Moderate
        </span>
      </div>
      <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
        All drafts are encrypted at rest and access is logged for audit.
      </p>
    </div>
  )
}

function UserCard() {
  return (
    <div className="flex items-center gap-3 border-t border-white/[0.07] px-5 py-4">
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] font-mono text-[11px] text-foreground"
      >
        {currentUser.initials}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-medium text-foreground">{currentUser.name}</span>
        <span className="block truncate text-[11px] text-muted-foreground">{currentUser.role}</span>
      </span>
    </div>
  )
}

export function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5">
        <Brand />
      </div>
      <div className="flex-1 overflow-y-auto pb-6">
        <SidebarNav onNavigate={onNavigate} />
        <div className="px-5 pt-8">
          <ComplianceCard />
        </div>
      </div>
      <UserCard />
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/[0.07] bg-sidebar lg:block">
      <div className="sticky top-0 h-dvh">
        <SidebarBody />
      </div>
    </aside>
  )
}
