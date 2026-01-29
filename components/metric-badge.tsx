import { cn } from "@/lib/utils"

interface MetricBadgeProps {
  value: string
  label: string
  variant?: "default" | "large" | "card"
  className?: string
}

export function MetricBadge({ value, label, variant = "default", className }: MetricBadgeProps) {
  if (variant === "card") {
    return (
      <div className={cn("bg-card border border-border rounded-xl p-6 text-center", className)}>
        <p className="text-3xl md:text-4xl font-bold text-primary mb-2">{value}</p>
        <p className="text-muted-foreground text-sm">{label}</p>
      </div>
    )
  }

  if (variant === "large") {
    return (
      <div className={cn("space-y-1", className)}>
        <p className="text-2xl md:text-3xl font-bold text-primary">{value}</p>
        <p className="text-muted-foreground text-sm">{label}</p>
      </div>
    )
  }

  return (
    <div className={cn("inline-flex items-center gap-2 bg-secondary/50 rounded-full px-3 py-1", className)}>
      <span className="text-sm font-semibold text-primary">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}
