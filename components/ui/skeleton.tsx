export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-card/[0.05] rounded-lg ${className}`} />
  )
}
