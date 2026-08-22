import { Breadcrumb } from '@/components/layout/breadcrumb'
import { MobileNav } from '@/components/layout/mobile-nav'
import { NotificationsMenu } from '@/components/layout/notifications-menu'
import { SearchField } from '@/components/layout/search-field'
import { SystemStatus } from '@/components/layout/system-status'
import { currentUser } from '@/lib/mock-data'

interface TopbarProps {
  breadcrumb: { label: string; href?: string }[]
}

export function Topbar({ breadcrumb }: TopbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <MobileNav />
        <Breadcrumb items={breadcrumb} />

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <SearchField className="hidden w-56 xl:block xl:w-72" />
          <div className="hidden sm:block">
            <SystemStatus />
          </div>
          <NotificationsMenu />
          <button
            type="button"
            aria-label={`Account menu for ${currentUser.name}`}
            className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] font-mono text-[11px] text-foreground transition-colors hover:border-primary/40"
          >
            {currentUser.initials}
          </button>
        </div>
      </div>
      <div className="border-t border-white/[0.05] px-4 py-3 sm:px-6 xl:hidden">
        <SearchField />
      </div>
    </header>
  )
}
