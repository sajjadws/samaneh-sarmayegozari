"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { Badge } from "@/miz/themes/react";

// function projectStatusBadge(status) {
//   switch (status) {
//     case "in_progress":
//       return <Badge variant="success">در حال اجرا</Badge>;

//     case "fundraising":
//       return <Badge variant="warning">در حال جذب سرمایه</Badge>;

//     case "completed":
//       return <Badge variant="danger">تمام شده</Badge>;
//   }
// }

// function profitPaymentStatusBadge(status) {
//   switch (status) {
//     case "in_progress":
//       return <Badge variant="success">در حال اجرا</Badge>;

//     case "fundraising":
//       return <Badge variant="warning">در حال جذب سرمایه</Badge>;

//     case "completed":
//       return <Badge variant="danger">تمام شده</Badge>;
//   }
// }

// function refundStatusBadge(status) {
//   switch (status) {
//     case "in_progress":
//       return <Badge variant="success">در حال اجرا</Badge>;

//     case "fundraising":
//       return <Badge variant="warning">در حال جذب سرمایه</Badge>;

//     case "completed":
//       return <Badge variant="danger">تمام شده</Badge>;
//   }
// }

const columnHelper = createColumnHelper();

export const columns = [
  columnHelper.accessor("title", {
    header: "عنوان طرح",
  }),

  columnHelper.accessor("fundedAmount", {
    header: "مبلغ جذب شده",
  }),

  columnHelper.accessor("status", {
    header: "وضعیت طرح",
    // cell: (info) => projectStatusBadge(info.getValue()),
  }),

  columnHelper.accessor("projectedProfit", {
    header: "سود پیش‌بینی شده",
  }),

  columnHelper.display({
    id: "actions",
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
];
