"use client";

import { Badge } from "@/miz/themes/react";
import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { formatNumber } from "@/lib/helpers/format-number";

function publicationStatusBadge(status){
  switch (status){
    case "approved":
      return (<Badge variant="success">تایید شده</Badge>);
    case "rejected":
      return (<Badge variant="danger">رد شده</Badge>);
    case "pending":
      return (<Badge variant="warning">درحال بررسی</Badge>);
  }
}

const columnHelper = createColumnHelper();
export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "عنوان طرح",
  }),
  columnHelper.accessor("fundedAmount", {
    header: "مبلغ تامین شده",
    cell: ({ getValue }) => formatNumber(getValue())
  }),
  columnHelper.accessor("targetAmount", {
    header: "مبلغ هدف",
    cell: ({ getValue }) => formatNumber(getValue())
  }),
  columnHelper.accessor("progressPercentage", {
    header: "درصد پیشرفت",
    cell: (info) => `${info.getValue()}%`
  }),
  columnHelper.accessor("operations", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData}/>
  }),
]);