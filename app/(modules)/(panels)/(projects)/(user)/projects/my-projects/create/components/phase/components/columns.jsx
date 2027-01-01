"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { formatDate } from "@/lib/helpers/format-date";
import { formatNumber } from "@/lib/helpers/format-number";

const columnHelper = createColumnHelper();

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
      cell: ({ getValue }) => formatDate(getValue())
    }),
    columnHelper.accessor("endDate", {
      header: "تاریخ پایان",
      cell: ({ getValue }) => formatDate(getValue())
    }),
    columnHelper.accessor("targetAmount", {
      header: "مبلغ هدف",
      cell: ({ getValue }) => formatNumber(getValue())
    }),
    columnHelper.accessor("projectedRevenue", {
      header: "درآمد پیش بینی شده",
      cell: ({ getValue }) => formatNumber(getValue())
    }),
    columnHelper.accessor("projectedProfit", {
      header: "درآمد پیش بینی شده",
      cell: ({ getValue }) => formatNumber(getValue())
    }),
    columnHelper.accessor("display", {
      header: "عملیات",
      cell: ({ row }) => <CellActions setDataPhases={setDataPhases} cellData={row.original} />,
    }),
  ]);
};
