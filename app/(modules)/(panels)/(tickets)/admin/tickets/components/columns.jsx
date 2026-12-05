import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

const statusLabels = {
  PENDING: "در انتظار تأیید",
  APPROVED: "تأیید شده",
  REJECTED: "رد شده",
};

export const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "شناسه",
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    header: "موضوع",
  }),
  columnHelper.accessor((row) => Number(row.age), {
    id: "age",
    header: "کاربر ثبت کننده",
  }),
  columnHelper.accessor("visits", {
    header: "زمان درخواست",
  }),
  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: ({ getValue }) => {
      const status = getValue();
      return (
        <Badge
          variant="secondary"
          statusLabels={statusLabels}
          status={getValue()}
          className="on-primary-color radius-all-full"
        >
          درحال بررسی
        </Badge>
      );
    },
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: ({ row }) => {
      return <CellActions cellData={row.original} />;
    },
  }),
]);
