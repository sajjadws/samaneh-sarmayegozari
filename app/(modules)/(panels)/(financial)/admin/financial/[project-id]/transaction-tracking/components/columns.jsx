"use client";

import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper();
export const columns = columnHelper.columns([
  columnHelper.accessor("transactionId", {
    header: "شماره تراکنش",
  }),
  columnHelper.accessor("user", {
    header: "کاربر",
  }),
  columnHelper.accessor("transactionType", {
    header: "نوع تراکنش",
  }),
  columnHelper.accessor("amount", {
    header: "مبلغ",
  }),
  columnHelper.accessor("date", {
    header: "تاریخ",
  }),
]);
