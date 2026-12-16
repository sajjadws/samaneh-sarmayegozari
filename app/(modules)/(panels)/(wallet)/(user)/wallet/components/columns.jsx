"use client";

import { Badge } from "@/miz/themes/react";
import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

function projectStatusBadge(status) {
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
  columnHelper.accessor("projectTitle", {
    header: "عنوان طرح",
  }),
  columnHelper.accessor("date", {
    header: "تاریخ",
  }),
  columnHelper.accessor("transactionType", {
    header: "نوع عملیات",
  }),
  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: (cellData) => projectStatusBadge(cellData.getValue()),
  }),
  columnHelper.accessor("amount", {
    header: "مبلغ",
  }),
  columnHelper.accessor("balanceChange", {
    header: "افزایش / کاهش موجودی",
    cell: (cellData) => (
      <span className="ltr d-flex justify-content-end align-items-center">{cellData.getValue()}</span>
    ),
  }),
  columnHelper.display({
    id: "operations",
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
