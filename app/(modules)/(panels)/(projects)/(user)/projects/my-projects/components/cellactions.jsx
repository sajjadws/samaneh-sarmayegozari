import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions() {
  return (
    <Link href={""}>
      <Button size="sm" variant="default">
        مشاهده جزئیات
      </Button>
    </Link>
  );
}
