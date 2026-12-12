import { Button } from "@/miz/themes/react";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const projectId = cellData.row.original.id;

  return (
    <Link href={`/admin/projects/${projectId}`}>
      <Button size="sm" variant="default" className="radius-all-small">
        مشاهده جزئیات
      </Button>
    </Link>
  );
}
