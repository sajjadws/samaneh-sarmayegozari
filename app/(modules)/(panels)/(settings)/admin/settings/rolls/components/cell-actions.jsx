import { routes } from "@/lib/routes/routes";
import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";

export default function CellActions({ cellData }) {
  const rollId = cellData.row.original.id;
  return (
    // <Link href={`/admin/settings/rolls/${rollId}`}>
    <Link href={routes.panels.admin.settings.roles.details(rollId)}>
      <Button size="sm" variant="default" className="txt-size-small radius-all-small px-2 py-2">
        مشاهده دسترسی ها
      </Button>
    </Link>
  );
}
