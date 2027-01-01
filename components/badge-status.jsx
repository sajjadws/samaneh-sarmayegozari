"use client";

import { Badge } from "@/miz/themes/react";

export function BadgeStatus({ options, status, icon, className }) {
  return (
    <Badge className={className} variant={options?.[status]?.variant ?? "disabled"}>
      {icon && icon}
      <span>{options?.[status]?.label ?? "not found status or label"}</span>
    </Badge>
  );
}
