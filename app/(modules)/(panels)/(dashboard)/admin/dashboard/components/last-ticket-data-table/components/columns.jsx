"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    header: "شناسه تیکت",
  }),
  columnHelper.accessor((row) => Number(row.age), {
    id: "age",
    header: "موضوع",
  }),
  columnHelper.accessor("visits", {
    header: "زمان درخواست",
  }),
  columnHelper.accessor("status", {
    header: "وضعیت انتشار",
    cell: () => {
      return (
        <Badge variant="secondary" className="on-primary-color radius-all-full">
          درحال بررسی
        </Badge>
      );
    },
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: ({ row }) => {
      return <CellActions cellData={row.original} />;
    },
  }),
]);
