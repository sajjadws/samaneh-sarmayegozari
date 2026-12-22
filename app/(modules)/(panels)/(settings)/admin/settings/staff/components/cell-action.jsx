"use client";

import { useState } from "react";
import { Button } from "@/miz/themes/react/button/button";
import { IconEdit } from "@tabler/icons-react";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";

export default function CellActions({ cellData }) {
  const userId = cellData.row.original.id;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="d-flex align-items-center w-fit-content gap-1">
      <Link href={routes.panels.admin.settings.roles.details("test")}>
        <Button variant="default" size="sm" onClick={() => setIsOpen(true)}>
          <IconEdit />
          <span>ویرایش دسترسی ها</span>
        </Button>
      </Link>
    </div>
  );
}
