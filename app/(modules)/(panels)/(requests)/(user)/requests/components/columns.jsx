import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("tracking_code", {
    header: "کد پیگیری",
  }),
  columnHelper.accessor("title", {
    header: "نوع درخواست",
  }),
  columnHelper.accessor("date", {
    header: "تاریخ ثبت",
  }),

  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: () => {
      return (
        <Badge variant="secondary" className="on-primary-color radius-all-full">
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
