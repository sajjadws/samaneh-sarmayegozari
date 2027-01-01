"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import TicketStatusBadge from "../../../(user)/tickets/components/ticket-status";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "موضوع",
  }),
  columnHelper.accessor("user.name", {
    header: "کاربر ثبت کننده",
    cell: (info) => info.getValue() || "نامشخص",
  }),
  columnHelper.accessor("createdAt", {
    header: "زمان درخواست",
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
