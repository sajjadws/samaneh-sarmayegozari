import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const ticketId = cellData.row.original.id;
  return (
    <Link href={`/admin/tickets/${ticketId}`}>
      <Button size="sm" variant="default">
        مشاهده جزئیات
      </Button>
    </Link>
  );
}
