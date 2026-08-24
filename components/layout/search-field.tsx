import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SearchField({ className }: { className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <label htmlFor="workspace-search" className="sr-only">
        Search sessions, audit events, and documents
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        id="workspace-search"
        type="search"
        placeholder="Search sessions, audit events, documents..."
        className="h-9 w-full rounded-[10px] border border-border bg-card/[0.04] pr-14 pl-9 text-[13px] text-foreground placeholder:text-muted-foreground/70 focus:border-primary/40 focus:bg-card/[0.06]"
      />
      <kbd
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded border border-border bg-foreground/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
      >
        ⌘K
      </kbd>
    </div>
  )
}
