"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "عنوان طرح",
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    header: "مبلغ جذب شده",
  }),
  columnHelper.accessor("statusProject", {
    header: "وضعیت طرح",
    cell: () => {
      return (
        <Badge variant="warning" size="lg" className="on-primary-color radius-all-full">
          درحال جذب سرمایه
        </Badge>
      );
    },
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "finance",
    header: "سود",
  }),

  columnHelper.accessor("statusFiance", {
    header: "وضعیت پرداخت سود",
    cell: () => {
      return (
        <Badge variant="success" size="lg" className="on-primary-color radius-all-full">
          درحال بررسی
        </Badge>
      );
    },
  }),
  columnHelper.accessor("statusNext", {
    header: "وضعیت عودت",
    cell: () => {
      return (
        <Badge variant="danger" size="lg" className="on-primary-color radius-all-full">
          درحال بررسی
        </Badge>
      );
    },
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
