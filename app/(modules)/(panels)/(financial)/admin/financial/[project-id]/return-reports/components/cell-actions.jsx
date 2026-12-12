import { Button } from "@/miz/themes/react";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const projectId = cellData.row.original.id;

  return (
    <div className="d-flex align-items-center gap-2">
      <Link href={`/admin/financial/${projectId}/profit-reports`}>
        <Button size="sm" variant="default" className="txt-size-small radius-all-small px-2 py-2">
          مشاهده جزئیات
        </Button>
      </Link>
    </div>
  );
}
