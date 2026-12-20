"use client";

import { routes } from "@/lib/routes/routes";
import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions() {
  return (
    <Link href={routes.panels.admin.tickets.details("test")}>
      <Button size="sm" variant="default" className="txt-size-small radius-all-small px-2 py-2">
        مشاهده جزئیات
      </Button>
    </Link>
  );
}
