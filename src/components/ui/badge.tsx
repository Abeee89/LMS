import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/cn.ts";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-[var(--radius-control)] border px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "border-[var(--border-default)] bg-[var(--bg-subtle)] text-[var(--text-primary)]",
        safe: "border-green-200 bg-green-50 text-[var(--semantic-safe)]",
        hazard: "border-red-200 bg-red-50 text-[var(--semantic-hazard)]",
        info: "border-sky-200 bg-sky-50 text-[var(--semantic-info)]",
        warning: "border-amber-200 bg-amber-50 text-[var(--accent-volt)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
