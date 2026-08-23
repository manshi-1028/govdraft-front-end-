import { StatusPill } from '@/components/ui/status-pill'

export function SystemStatus() {
  return (
    <StatusPill tone="success" dot pulse title="All E-Sutraधार services are operational">
      <span className="sr-only">System status: </span>
      Operational
    </StatusPill>
  )
}
