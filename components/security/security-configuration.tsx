import { Panel, PanelContent, PanelDescription, PanelHeader, PanelTitle } from '@/components/ui/panel'
import { StatusPill } from '@/components/ui/status-pill'
import { Button } from '@/components/ui/button'
import { securityControls, type SecurityControl } from '@/lib/mock-data'

const statusMeta: Record<SecurityControl['status'], { tone: 'success' | 'warning' | 'neutral'; label: string }> = {
  enforced: { tone: 'success', label: 'Enforced' },
  partial: { tone: 'warning', label: 'Partial' },
  disabled: { tone: 'neutral', label: 'Disabled' },
}

export function SecurityConfiguration() {
  return (
    <Panel aria-labelledby="security-configuration-heading">
      <PanelHeader>
        <div>
          <PanelTitle id="security-configuration-heading">Security configuration</PanelTitle>
          <PanelDescription>
            Controls applied across every member of this workspace. Changes require administrator approval.
          </PanelDescription>
        </div>
        <Button variant="brand" size="sm">
          Review policy
        </Button>
      </PanelHeader>
      <PanelContent className="p-0">
        <ul className="divide-y divide-white/[0.05]">
          {securityControls.map((control) => {
            const meta = statusMeta[control.status]

            return (
              <li key={control.id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:gap-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[13px] font-medium text-foreground">{control.name}</p>
                    <span className="font-mono text-[10px] text-muted-foreground/70">{control.id}</span>
                  </div>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{control.description}</p>
                </div>
                <StatusPill tone={meta.tone} dot className="w-fit shrink-0">
                  {meta.label}
                </StatusPill>
              </li>
            )
          })}
        </ul>
      </PanelContent>
    </Panel>
  )
}
