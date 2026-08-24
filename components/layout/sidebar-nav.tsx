'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navItems } from '@/lib/navigation'
import { cn } from '@/lib/utils'

interface SidebarNavProps {
  onNavigate?: () => void
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname()

  return (
    <nav aria-label="Primary" className="px-3">
      <p className="px-3 pb-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground/70 uppercase">
        Workspace
      </p>
      <ul className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'group relative flex items-center gap-3 rounded-[10px] px-3 py-2 text-[13px] font-medium transition-colors',
                  isActive
                    ? 'border border-primary/20 bg-linear-100 from-primary/16 to-accent/16 text-foreground'
                    : 'border border-transparent text-muted-foreground hover:bg-card/[0.04] hover:text-foreground',
                )}
              >
                {isActive ? (
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-0 h-5 w-[2px] -translate-y-1/2 rounded-r-full bg-primary"
                  />
                ) : null}
                <Icon
                  aria-hidden
                  className={cn(
                    'size-4 shrink-0 transition-colors',
                    isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground',
                  )}
                />
                <span className="truncate">{item.label}</span>
                {item.badge ? (
                  <span className="ml-auto rounded border border-border bg-foreground/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
