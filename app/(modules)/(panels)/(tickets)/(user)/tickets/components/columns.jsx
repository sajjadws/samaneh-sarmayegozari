"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import TicketStatusBadge from "./ticket-status";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "عنوان تیکت",
  }),
  columnHelper.accessor("createdAt", {
    header: "تاریخ",
    cell: (info) => info.getValue().toLocaleDateString("fa-IR"),
  }),
  columnHelper.accessor("status", {
    header: "وضعیت",
    cell: (info) => <TicketStatusBadge status={info.getValue()} />,
  }),
  columnHelper.accessor("display", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
