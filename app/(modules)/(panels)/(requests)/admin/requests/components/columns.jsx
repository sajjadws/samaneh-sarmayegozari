import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

function statusBadge(status) {
  switch (status) {
    case "approved":
      return <Badge variant="success">تایید شده</Badge>;
    case "rejected":
      return <Badge variant="danger">رد شده</Badge>;
    case "pending":
      return <Badge variant="warning">درحال بررسی</Badge>;
  }
}

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("tracking_code", {
    header: "نام و نام خانوادگی",
  }),
  columnHelper.accessor("title", {
    header: "نوع درخواست",
  }),
  columnHelper.accessor("date", {
    header: "تاریخ ثبت",
  }),

  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: (info) => statusBadge(info.getValue()),
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
