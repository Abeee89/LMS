import * as React from "react";

import { cn } from "../../lib/cn.ts";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-[var(--radius-control)] bg-slate-200", className)}
      {...props}
    />
  );
}
