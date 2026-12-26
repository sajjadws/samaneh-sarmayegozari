"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { Badge } from "@/miz/themes/react/badge/badge";

function ticketStatusBadge(status) {
  switch (status) {
    case "new":
      return <Badge variant="success">جدید</Badge>;
    case "closed":
      return <Badge variant="disabled">بسته شده</Badge>;
    case "under_review":
      return <Badge variant="warning">درحال بررسی</Badge>;
    case "answered":
      return <Badge variant="success">درحال بررسی</Badge>;
  }
}

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "عنوان تیکت",
  }),
  columnHelper.accessor("createdAt", {
    header: "تاریخ",
    cell: (info) => (
      info.getValue().toLocaleDateString("fa-IR")
    )
  }),
  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: (info) => ticketStatusBadge(info.getValue()),
  }),
  columnHelper.accessor("display", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
