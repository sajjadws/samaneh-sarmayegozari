"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "عنوان طرح",
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    header: "مبلغ تامین شده",
  }),
  columnHelper.accessor((row) => Number(row.age), {
    id: "age",
    header: "مبلغ هدف",
  }),
  columnHelper.accessor("visits", {
    header: "درصد پیشرفت",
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
