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
  columnHelper.accessor("projectTitle", {
    header: "عنوان طرح",
  }),
  columnHelper.accessor("investmentAmount", {
    header: "مبلغ مشارکت",
  }),
  columnHelper.accessor("date", {
    header: "تاریخ سرمایه گذاری",
  }),
  columnHelper.accessor("projectStatus", {
    header: "وضعیت طرح",
    cell: (cellData) => projectStatusBadge(cellData.getValue()),
  }),
  columnHelper.accessor("profit", {
    header: "سود",
  }),
  columnHelper.accessor("statusPay", {
    header: " وضعیت پرداخت سود",
    cell: (cellData) => profitPaymentStatusBadge(cellData.getValue()),
  }),
  columnHelper.accessor("refundStatus", {
    header: " وضعیت عودت",
    cell: (cellData) => refundStatusBadge(cellData.getValue()),
  }),
  columnHelper.accessor("veiw", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
