import type { Session } from '@/lib/sessions-data'
import { SessionCard, SessionRow } from '@/components/security/session-row'

interface SessionTableProps {
  sessions: Session[]
  /** Reserved for later: revoking a session. No-op for now. */
  onRevoke?: (id: string) => void
}

const columns = [
  { key: 'device', label: 'Device' },
  { key: 'family', label: 'Session Family ID' },
  { key: 'created', label: 'Created At' },
  { key: 'lastActive', label: 'Last Active' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: '', srLabel: 'Action' },
] as const

export function SessionTable({ sessions, onRevoke }: SessionTableProps) {
  return (
    <div className="panel overflow-hidden">
      {/* Desktop / tablet: table with horizontal scroll fallback */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.08]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="px-4 py-3 font-mono text-[10px] font-medium tracking-[0.12em] text-muted-foreground uppercase first:pl-6 last:pr-6 last:text-right"
                >
                  {'srLabel' in column && column.srLabel ? (
                    <span className="sr-only">{column.srLabel}</span>
                  ) : (
                    column.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <SessionRow key={session.id} session={session} onRevoke={onRevoke} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: compact cards */}
      <div className="flex flex-col gap-3 p-4 md:hidden">
        {sessions.map((session) => (
          <SessionCard key={session.id} session={session} onRevoke={onRevoke} />
        ))}
      </div>
    </div>
  )
}
