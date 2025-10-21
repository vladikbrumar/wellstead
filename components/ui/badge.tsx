import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-smooth",
  {
    variants: {
      variant: {
        default:
          "border-[var(--line)] bg-[var(--surface)] text-[var(--text)]",
        secondary:
          "border-[var(--accent)]/20 bg-[var(--accent)]/10 text-[var(--accent)]",
        outline: "border-[var(--line)] text-[var(--text)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
