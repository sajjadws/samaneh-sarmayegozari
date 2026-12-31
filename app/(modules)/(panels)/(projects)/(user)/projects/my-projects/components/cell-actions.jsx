import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions({ cellData }) {
  console.log(cellData.row.id);
  return (
    <Link href={""}>
      <Button size="sm" variant="default">
        مشاهده جزئیات
      </Button>
    </Link>
  );
}
