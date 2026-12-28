"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  // columnHelper.accessor("firstName", {
  //   header: "ردیف",
  // }),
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
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
