import { routes } from "@/lib/routes/routes";
import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const rollId = cellData.row.original.id;
  return (
    <Link href={routes.panels.admin.settings.roles.details(rollId)}>
      <Button size="sm" variant="default">
        مشاهده دسترسی ها
      </Button>
    </Link>
  );
}
