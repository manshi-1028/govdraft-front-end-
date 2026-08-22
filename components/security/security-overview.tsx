/*
 * Client component so `securityMetrics` (which holds Lucide icon components)
 * is imported inside the client graph rather than passed across the
 * server/client boundary as a prop.
 */
'use client'

import { StatCard } from '@/components/security/stat-card'
import { securityMetrics } from '@/lib/mock-data'

export function SecurityOverview() {
  return (
    <section aria-labelledby="security-overview-heading">
      <h2 id="security-overview-heading" className="sr-only">
        Security overview
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {securityMetrics.map((metric, index) => (
          <StatCard key={metric.id} metric={metric} index={index} />
        ))}
      </div>
    </section>
  )
}
