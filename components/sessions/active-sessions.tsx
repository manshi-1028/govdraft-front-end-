import { Panel, PanelContent, PanelDescription, PanelFooter, PanelHeader, PanelTitle } from '@/components/ui/panel'
import { SessionRow } from '@/components/sessions/session-row'
import { Button } from '@/components/ui/button'
import { activeSessions } from '@/lib/mock-data'

export function ActiveSessions() {
  return (
    <Panel aria-labelledby="active-sessions-heading">
      <PanelHeader>
        <div>
          <PanelTitle id="active-sessions-heading">Active sessions</PanelTitle>
          <PanelDescription>
            Devices currently signed in to this workspace. Revoke anything you do not recognize.
          </PanelDescription>
        </div>
        <Button variant="outline" size="sm">
          Revoke all others
        </Button>
      </PanelHeader>
      <PanelContent className="p-0">
        <ul className="divide-y divide-white/[0.05]">
          {activeSessions.map((session) => (
            <SessionRow key={session.id} session={session} />
          ))}
        </ul>
      </PanelContent>
      <PanelFooter>
        <p className="text-[12px] text-muted-foreground">
          Sessions expire automatically after 30 minutes of inactivity.
        </p>
        <span className="font-mono text-[11px] text-muted-foreground/70">
          {activeSessions.length} active
        </span>
      </PanelFooter>
    </Panel>
  )
}
