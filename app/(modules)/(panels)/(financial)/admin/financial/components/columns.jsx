"use client";

import { Badge } from "@/miz/themes/react";
import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

function projectStatusBadge(status) {
  switch (status) {
    case "in_progress":
      return <Badge variant="success">در حال اجرا</Badge>;

    case "fundraising":
      return <Badge variant="warning">در حال جذب سرمایه</Badge>;

    case "completed":
      return <Badge variant="danger">تمام شده</Badge>;
  }
}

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
  columnHelper.accessor("investorCount", {
    header: "تعداد سرمایه گذاران",
    cell: (info) => `${info.getValue()}`,
  }),
  columnHelper.accessor("projectStatus", {
    header: "وضعیت طرح",
    cell: (info) => projectStatusBadge(info.getValue()),
  }),
  columnHelper.accessor("operations", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
