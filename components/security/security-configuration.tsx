import { securityConfigItems } from '@/lib/security-config-data'
import { ConfigRow } from '@/components/security/config-row'

export function SecurityConfiguration() {
  return (
    <section aria-labelledby="security-configuration-heading" className="flex flex-col gap-4">
      <div className="max-w-xl">
        <h2
          id="security-configuration-heading"
          className="text-[15px] leading-6 font-medium tracking-tight text-foreground"
        >
          Security Configuration
        </h2>
        <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
          Current security settings and compliance status.
        </p>
      </div>

      <div className="panel px-4 py-2 sm:px-6 sm:py-3">
        {securityConfigItems.map((item) => (
          <ConfigRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
