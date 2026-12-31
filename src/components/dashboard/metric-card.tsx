import * as React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.tsx";

export function MetricCard({
  label,
  value,
  hint,
  icon,
  mono = true,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
        <CardTitle className="text-sm font-medium text-[var(--text-secondary)]">
          {label}
        </CardTitle>
        {icon ? <span aria-hidden="true">{icon}</span> : null}
      </CardHeader>
      <CardContent className="pt-0">
        <p className={mono ? "mono text-3xl font-bold" : "text-3xl font-bold"}>{value}</p>
        {hint ? (
          <p className="mt-1 text-xs text-[var(--text-secondary)]">{hint}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
