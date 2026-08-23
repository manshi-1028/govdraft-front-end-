import { ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Brand({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span
        aria-hidden
        className="gradient-brand flex size-8 items-center justify-center rounded-[10px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]"
      >
        <ShieldCheck className="size-4 text-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-foreground">E-Sutraधार</span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
          Secure workspace
        </span>
      </span>
    </div>
  )
}
