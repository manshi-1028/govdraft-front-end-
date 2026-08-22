interface ConfigBadgeProps {
  value: string
}

/** Read-only monospace badge for a technical configuration value. */
export function ConfigBadge({ value }: ConfigBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-md border border-white/[0.07] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] leading-5 text-foreground/85">
      {value}
    </span>
  )
}
