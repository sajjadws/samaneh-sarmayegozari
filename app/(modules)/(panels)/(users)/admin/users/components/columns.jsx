import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("fullName", {
    header: "نام و نام خانوادگی",
  }),
  columnHelper.accessor("phoneNumber", {
    header: "شماره موبایل",
  }),
  // columnHelper.accessor((row) => Number(row.age), {
  //   id: "age",
  //   header: "کاربر ثبت کننده",
  // }),
  columnHelper.accessor("loginDate", {
    header: "تاریخ ثبت نام",
  }),
  columnHelper.accessor("account-status", {
    header: "وضعیت حساب",
    cell: () => {
      return (
        <Badge variant="secondary" className="on-primary-color radius-all-full">
          فعال
        </Badge>
      );
    },
  }),
  columnHelper.accessor("status", {
    header: "وضعیت احراز هویت",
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
