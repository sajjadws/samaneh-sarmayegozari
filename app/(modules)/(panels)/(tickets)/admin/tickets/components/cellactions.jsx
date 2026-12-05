import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions() {
  return (
    <Link href="/admin/tickets/[ticket-id]">
      <Button size="" variant="default" className="txt-size-small radius-all-small px-2 py-2">
        مشاهده جزئیات
      </Button>
    </Link>
  );
}
