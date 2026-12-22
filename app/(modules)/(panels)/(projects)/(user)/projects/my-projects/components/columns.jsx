"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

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

function profitPaymentStatusBadge(status) {
  switch (status) {
    case "in_progress":
      return <Badge variant="success">در حال اجرا</Badge>;

    case "fundraising":
      return <Badge variant="warning">در حال جذب سرمایه</Badge>;

    case "completed":
      return <Badge variant="danger">تمام شده</Badge>;
  }
}

function refundStatusBadge(status) {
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
  columnHelper.accessor("amountAttracted", {
    header: "مبلغ جذب شده",
  }),
  columnHelper.accessor("projectStatus", {
    header: "وضعیت طرح",
    cell: (info) => projectStatusBadge(info.getValue()),
  }),
  columnHelper.accessor("profit", {
    header: "سود",
  }),
  columnHelper.accessor("profitPaymentStatus", {
    header: "وضعیت پرداخت سود",
    cell: (info) => profitPaymentStatusBadge(info.getValue()),
  }),
  columnHelper.accessor("refundStatus", {
    header: "وضعیت عودت",
    cell: (info) => refundStatusBadge(info.getValue()),
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
