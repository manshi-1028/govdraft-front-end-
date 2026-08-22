import { LogOut } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { sessions } from '@/lib/sessions-data'
import { SessionTable } from '@/components/security/session-table'

export function ActiveSessions() {
  return (
    <section aria-labelledby="active-sessions-heading" className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <h2
            id="active-sessions-heading"
            className="text-[15px] leading-6 font-medium tracking-tight text-foreground"
          >
            Active Sessions
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
            Manage devices and authentication sessions currently associated with your account.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="subtle-button self-start"
        >
          <LogOut aria-hidden />
          Logout all other devices
        </Button>
      </div>

      <SessionTable sessions={sessions} />
    </section>
  )
}
