"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "ردیف",
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    header: "عنوان فاز",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "توضیحات",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "تاریخ شروع",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "تاریخ پایان",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "مبلغ هدف",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "مبلغ‌مورد‌نیاز",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "درآمد پیش بینی شده",
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
