import { Button } from "@/miz/themes/react";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const projectId = cellData.row.original.id;

  return (
    <div className="d-flex align-items-center gap-2">
      <Link href={`/admin/financial/${projectId}/profit-reports`}>
        <Button size="sm" variant="default" >
          مشاهده جزئیات
        </Button>
      </Link>
    </div>
  );
}
