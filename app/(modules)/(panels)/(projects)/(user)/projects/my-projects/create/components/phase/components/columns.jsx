"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

const columnHelper = createColumnHelper();

// export const columns = columnHelper.columns([
//   columnHelper.accessor("title", {
//     header: "عنوان فاز",
//   }),
//   columnHelper.accessor("description", {
//     header: "توضیحات",
//   }),
//   columnHelper.accessor("startDate", {
//     header: "تاریخ شروع",
//   }),
//   columnHelper.accessor("endDate", {
//     header: "تاریخ پایان",
//   }),
//   columnHelper.accessor("targetAmount", {
//     header: "مبلغ هدف",
//   }),
//   columnHelper.accessor("projectedRevenue", {
//     header: "درآمد پیش بینی شده",
//   }),
//   columnHelper.accessor("projectedProfit", {
//     header: "درآمد پیش بینی شده",
//   }),
//   columnHelper.accessor("display", {
//     header: "عملیات",
//     cell: ({ row }) => <CellActions setDataPhases={setData} cellData={row.original} />,
//   }),
// ]);
export const getColumns = (setDataPhases) => {
  return columnHelper.columns([
    columnHelper.accessor("title", {
      header: "عنوان فاز",
    }),
    columnHelper.accessor("description", {
      header: "توضیحات",
    }),
    columnHelper.accessor("startDate", {
      header: "تاریخ شروع",
    }),
    columnHelper.accessor("endDate", {
      header: "تاریخ پایان",
    }),
    columnHelper.accessor("targetAmount", {
      header: "مبلغ هدف",
    }),
    columnHelper.accessor("projectedRevenue", {
      header: "درآمد پیش بینی شده",
    }),
    columnHelper.accessor("projectedProfit", {
      header: "درآمد پیش بینی شده",
    }),
    columnHelper.accessor("display", {
      header: "عملیات",
      cell: ({ row }) => <CellActions setDataPhases={setDataPhases} cellData={row.original} />,
    }),
  ]);
};
