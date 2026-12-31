import * as React from "react";

import { cn } from "../../lib/cn.ts";

export function StateFeedback({
  title,
  description,
  action,
  tone = "neutral",
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  tone?: "neutral" | "danger";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3 rounded-[var(--radius-card)] border border-dashed p-5",
        tone === "danger"
          ? "border-red-300 bg-red-50 text-[var(--semantic-hazard)]"
          : "border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)]",
        className,
      )}
      role={tone === "danger" ? "alert" : "status"}
    >
      <p className="text-base font-semibold">{title}</p>
      {description ? (
        <p className="text-sm text-[var(--text-secondary)]">{description}</p>
      ) : null}
      {action}
    </div>
  );
}
