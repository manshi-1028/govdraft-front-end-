import { ActivityBar } from '@/components/dashboard/activity-bar'

const data = [
  { day: 'Mon', value: 12 },
  { day: 'Tue', value: 19 },
  { day: 'Wed', value: 15 },
  { day: 'Thu', value: 25 },
  { day: 'Fri', value: 18 },
  { day: 'Sat', value: 8 },
  { day: 'Sun', value: 5 },
]

export function ActivityChart() {
  const max = Math.max(...data.map((d) => d.value))

  return (
    <section aria-labelledby="activity-chart-heading" className="panel p-5">
      <div className="mb-5">
        <h2 id="activity-chart-heading" className="text-[15px] font-semibold text-foreground">
          Document Activity
        </h2>
        <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
          Document uploads and reviews over the last 7 days.
        </p>
      </div>

      <div className="flex items-end gap-2">
        {data.map((d) => (
          <ActivityBar key={d.day} day={d.day} value={d.value} max={max} />
        ))}
      </div>
    </section>
  )
}
