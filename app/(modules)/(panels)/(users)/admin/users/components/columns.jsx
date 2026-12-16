import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import StatusActions from "./status-actions";
import { Badge } from "@/miz/themes/react/badge/badge";

function accountStatusBadge(status){
  switch (status){
    case "active":
      return (<Badge variant="success">فعال</Badge>);
    case "inactive":
      return (<Badge variant="danger">غیر فعال</Badge>);
  }
}

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("fullName", {
    header: "نام و نام خانوادگی",
  }),
  columnHelper.accessor("phoneNumber", {
    header: "شماره موبایل",
  }),
  columnHelper.accessor("loginDate", {
    header: "تاریخ ثبت نام",
  }),
  columnHelper.accessor("accountStatus", {
    header: "وضعیت حساب",
    cell: (info) => accountStatusBadge(info.getValue()),
  }),
  columnHelper.accessor("status", {
    header: "وضعیت احراز هویت",
    cell: (cellData) => <StatusActions cellData={cellData} />,
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
