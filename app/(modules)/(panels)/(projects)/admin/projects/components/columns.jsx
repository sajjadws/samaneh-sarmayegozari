"use client";

import { Badge } from "@/miz/themes/react";
import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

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

console.log(publicationStatusBadge("approved"));

const columnHelper = createColumnHelper();
export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "عنوان طرح",
  }),
  columnHelper.accessor("fundedAmount", {
    header: "مبلغ تامین شده",
  }),
  columnHelper.accessor("targetAmount", {
    header: "مبلغ هدف",
  }),
  columnHelper.accessor("progressPercentage", {
    header: "درصد پیشرفت",
    cell: (info) => `${info.getValue()}%`
  }),
  columnHelper.accessor("publicationStatus", {
    header: "وضعیت انتشار",
    cell: (info) => publicationStatusBadge(info.getValue())
  }),
  columnHelper.accessor("operations", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData}/>
  }),
]);