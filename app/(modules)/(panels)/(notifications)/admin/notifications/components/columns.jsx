"use client";

import { Badge } from "@/miz/themes/react";
import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

function notificationStatusBadge(status) {
  switch (status) {
    case "read":
      return <Badge variant="success">خوانده شده</Badge>;

    case "unread":
      return <Badge variant="warning">خوانده نشده</Badge>;
  }
}

const columnHelper = createColumnHelper();
export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "عنوان",
  }),
  columnHelper.accessor("description", {
    header: "توضیحات",
  }),
  columnHelper.accessor("time", {
    header: "زمان",
  }),
  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: (info) => notificationStatusBadge(info.getValue()),
  }),
  columnHelper.accessor("operations", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
