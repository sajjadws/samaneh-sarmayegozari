import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "شناسه",
  }),
  columnHelper.accessor("title", {
    header: "موضوع",
  }),
  columnHelper.accessor("user", {
    header: "کاربر ثبت کننده",
  }),
  columnHelper.accessor("date", {
    header: "زمان درخواست",
  }),
  columnHelper.accessor("account-status", {
    header: "وضعیت",
    cell: () => {
      return (
        <Badge variant="success" className="on-primary-color radius-all-full">
          فعال
        </Badge>
      );
    },
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
