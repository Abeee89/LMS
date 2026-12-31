import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/cn.ts";

const alertVariants = cva(
  "flex items-start gap-3 rounded-[var(--radius-control)] border p-3 text-sm",
  {
    variants: {
      variant: {
        info: "border-sky-200 bg-sky-50 text-[var(--semantic-info)]",
        warning: "border-amber-200 bg-amber-50 text-[var(--accent-volt)]",
        danger: "border-red-200 bg-red-50 text-[var(--semantic-hazard)]",
        success: "border-green-200 bg-green-50 text-[var(--semantic-safe)]",
      },
    },
    defaultVariants: { variant: "info" },
  },
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  role?: string;
}

export function Alert({ className, variant, role = "status", ...props }: AlertProps) {
  return (
    <div className={cn(alertVariants({ variant }), className)} role={role} {...props} />
  );
}
