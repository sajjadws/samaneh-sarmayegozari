import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { Badge } from "@/miz/themes/react/badge/badge";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "عنوان تیکت",
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    header: "تاریخ",
  }),
  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: () => {
      return (
        <Badge variant="warning" size="lg" className="on-primary-color radius-all-full">
          درحال بررسی
        </Badge>
      );
    },
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
