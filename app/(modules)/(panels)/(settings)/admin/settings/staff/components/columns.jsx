"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-action";
import StatusActions from "./status-actions";
import RollAction from "./roll-actions";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("fullName", {
    header: "نام و نام خانوادگی",
  }),
  columnHelper.accessor("phoneNumber", {
    header: "شماره موبایل",
  }),
  columnHelper.accessor("roll-status", {
    header: "نقش",
    cell: (cellData) => <RollAction cellData={cellData} />,
  }),
  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: (cellData) => <StatusActions cellData={cellData} />,
  }),
  columnHelper.accessor("loginDate", {
    header: "تاریخ عضویت ",
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
