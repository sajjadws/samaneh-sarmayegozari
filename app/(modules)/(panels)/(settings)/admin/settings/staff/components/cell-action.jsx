"use client";

import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const userId = cellData.row.original.id;

  return (
    <div className="d-flex align-items-center w-fit-content gap-1">
      <Link href={`/admin/users/${userId}`}>
        <Button size="" variant="default" className="txt-size-small radius-all-small px-2 py-2">
          مشاهده جزئیات
        </Button>
      </Link>
    </div>
  );
}
