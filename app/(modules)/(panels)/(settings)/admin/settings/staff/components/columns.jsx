"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-action";
import StatusActions from "./status-actions";
import { Badge } from "@/miz/themes/react/badge/badge";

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
  columnHelper.accessor("account-status", {
    header: "نقش",
    cell: () => {
      return (
        <Badge variant="secondary" className="on-primary-color radius-all-full">
          فعال
        </Badge>
      );
    },
  }),
  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: (cellData) => <StatusActions cellData={cellData} />,
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
