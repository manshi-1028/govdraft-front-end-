import Link from 'next/link'
import { Check, AlertTriangle, ArrowRight } from 'lucide-react'
import { ProgressRing } from '@/components/ui/progress-ring'

interface StatusRow {
  id: string
  label: string
  ok: boolean
}

const rows: StatusRow[] = [
  { id: 'systems', label: 'All systems operational', ok: true },
  { id: '2fa', label: '2FA enforced', ok: true },
  { id: 'password', label: '1 password expiring soon', ok: false },
]

export function SecurityStatusWidget() {
  return (
    <section aria-labelledby="security-status-heading" className="panel flex flex-col p-5">
      <div className="mb-5">
        <h2 id="security-status-heading" className="text-[15px] font-semibold text-foreground">
          Security Status
        </h2>
        <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
          Current security posture.
        </p>
      </div>

      <div className="flex flex-col items-center py-2">
        <div className="relative flex items-center justify-center">
          <ProgressRing value={98} label="Security score" size={96} />
          <div className="absolute flex flex-col items-center">
            <span className="font-mono text-[22px] leading-none font-medium tracking-tight text-foreground">
              98
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              / 100
            </span>
          </div>
        </div>
        <p className="mt-3 text-[13px] font-medium text-success">Excellent</p>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.08] pt-4">
        {rows.map((row) => (
          <div key={row.id} className="flex items-center gap-2.5">
            <span
              className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                row.ok
                  ? 'border-success/25 bg-success/10 text-success'
                  : 'border-warning/25 bg-warning/10 text-warning'
              }`}
            >
              {row.ok ? (
                <Check aria-hidden className="size-3" />
              ) : (
                <AlertTriangle aria-hidden className="size-3" />
              )}
            </span>
            <span className="text-[12px] leading-relaxed text-muted-foreground">{row.label}</span>
          </div>
        ))}
      </div>

      <Link
        href="/security"
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/[0.06] px-4 py-2.5 text-[13px] font-medium text-primary transition-colors hover:border-primary/50 hover:bg-primary/10"
      >
        View Security Dashboard
        <ArrowRight aria-hidden className="size-3.5" />
      </Link>
    </section>
  )
}
