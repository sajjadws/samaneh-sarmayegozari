"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { formatNumber } from "@/lib/helpers/format-number";
import { projectStatusOptions } from "@/lib/config/project-status";
import { BadgeStatus } from "@/components/badge-status";

const filteredProjectStatus = Object.fromEntries(
  Object.entries(projectStatusOptions).filter(
    ([status]) => ["DRAFT", "PENDING", "REJECTED", "APPROVED"].includes(status),
  ),
);

const columnHelper = createColumnHelper();

export const columns = [
  columnHelper.accessor("title", {
    header: "عنوان طرح",
  }),

  columnHelper.accessor("fundedAmount", {
    header: "مبلغ جذب شده",
    cell: ({ getValue }) => formatNumber(getValue()),
  }),

  columnHelper.accessor("status", {
    header: "وضعیت طرح",
    // cell: (info) => projectStatusBadge(info.getValue()),
    cell: ({ getValue }) => <BadgeStatus options={filteredProjectStatus} status={getValue()} />,
  }),

  columnHelper.accessor("projectedProfit", {
    header: "سود پیش‌بینی شده",
    cell: ({ getValue }) => formatNumber(getValue()),
  }),

  columnHelper.accessor("display", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
];
