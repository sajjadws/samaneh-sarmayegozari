import { Button } from "@/miz/themes/react";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const projectId = cellData.row.original.id;

  return (
    <div className="d-flex align-items-center gap-2">
      <Link href={`/admin/financial/${projectId}/profit-reports`}>
        <Button size="sm" variant="success" className="radius-all-extra-small">
          سود
        </Button>
      </Link>
      <Link href={`/admin/financial/${projectId}/return-reports`}>
        <Button size="sm" variant="danger" className="radius-all-extra-small">
          عودت
        </Button>
      </Link>
      <Link href={`/admin/financial/${projectId}/transaction-tracking`}>
        <Button size="sm" variant="information" className="radius-all-extra-small">
          تراکنش
        </Button>
      </Link>
    </div>
  );
}
