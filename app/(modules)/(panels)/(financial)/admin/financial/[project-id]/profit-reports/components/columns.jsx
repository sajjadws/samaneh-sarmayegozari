"use client";

import { Badge } from "@/miz/themes/react";
import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

function profitPaymentStatusBadge(status) {
  switch (status) {
    case "in_progress":
      return <Badge variant="success">در حال اجرا</Badge>;

    case "fundraising":
      return <Badge variant="warning">در حال جذب سرمایه</Badge>;

    case "completed":
      return <Badge variant="danger">تمام شده</Badge>;
  }
}

const columnHelper = createColumnHelper();
export const columns = columnHelper.columns([
  columnHelper.accessor("investor", {
    header: "سرمایه گذار",
  }),
  columnHelper.accessor("investmentAmount", {
    header: "مبلغ سرمایه گذاری",
  }),
  columnHelper.accessor("payableProfit", {
    header: "سود قابل پرداخت",
  }),
  columnHelper.accessor("profitPaymentStatus", {
    header: "وضعیت پرداخت سود",
    cell: (info) => profitPaymentStatusBadge(info.getValue()),
  }),
  columnHelper.accessor("operations", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
