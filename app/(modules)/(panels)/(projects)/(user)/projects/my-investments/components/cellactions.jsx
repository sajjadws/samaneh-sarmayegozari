import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const projecttId = cellData.row.original.id;
  return (
    <Link href={`/admin/project/${projecttId}`}>
      <Button size="sm" variant="default" className="txt-size-small radius-all-small px-2 py-2">
        مشاهده جزئیات
      </Button>
    </Link>
  );
}
