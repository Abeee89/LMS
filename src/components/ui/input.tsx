import * as React from "react";

import { cn } from "../../lib/cn.ts";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        "h-11 w-full rounded-[var(--radius-control)] border bg-white px-3 text-sm text-[var(--text-primary)] placeholder:text-slate-400",
        invalid ? "border-[var(--semantic-hazard)]" : "border-[var(--border-default)]",
        className,
      )}
      {...props}
    />
  );
}

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("text-sm font-medium text-[var(--text-primary)]", className)}
      {...props}
    />
  );
}
