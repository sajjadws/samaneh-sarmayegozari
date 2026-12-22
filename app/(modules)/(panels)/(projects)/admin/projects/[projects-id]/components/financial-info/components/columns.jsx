"use client";

import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper();
export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "فاز",
  }),
  columnHelper.accessor("fundedAmount", {
    header: "مبلغ هدف",
  }),
  columnHelper.accessor("targetAmount", {
    header: "مبلغ تامین شده",
  }),
  columnHelper.accessor("investorCount", {
    header: "درصد پیشرفت جذب سرمایه",
    cell: (info) => `${info.getValue()}`,
  }),
  columnHelper.accessor("targetAmoun", {
    header: "تعداد سرمایه گذاران",
  }),
]);
