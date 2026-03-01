import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-neonGreen focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-red-900 text-red-100 hover:bg-red-900/80",
        outline: "text-foreground border-cardBorder",
        neonGreen: "border-neonGreen/30 bg-neonGreen/10 text-neonGreen hover:bg-neonGreen/20 shadow-[0_0_5px_rgba(0,255,65,0.2)]",
        neonMagenta: "border-neonMagenta/30 bg-neonMagenta/10 text-neonMagenta hover:bg-neonMagenta/20 shadow-[0_0_5px_rgba(255,0,255,0.2)]",
        founding: "border-yellow-500/30 bg-yellow-500/10 text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.2)]",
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

export { Badge }
