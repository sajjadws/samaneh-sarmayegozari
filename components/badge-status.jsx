"use client";

import { Badge } from "@/miz/themes/react";

export function BadgeStatus({ options, status, icon }) {
  return (
    <Badge className="position-absolute inset-start-0 top-0 mx-5 my-3 opacity-8" variant={options?.[status]?.variant ?? "disabled"}>
      {icon && icon}
      <span>{options?.[status]?.label ?? "not found status or label"}</span>
    </Badge>
  );
}
