import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("ProjectTitle", {
    header: "عنوان طرح",
  }),
  columnHelper.accessor("InvestmentAmount", {
    header: "مبلغ مشارکت",
  }),
  columnHelper.accessor("date", {
    header: "تاریخ سرمایه گذاری",
  }),
  columnHelper.accessor("project-status", {
    header: "وضعیت طرح",
    cell: () => {
      return (
        <Badge variant="secondary" className="on-primary-color radius-all-full">
          درحال اجرا
        </Badge>
      );
    },
  }),
  columnHelper.accessor("Profit", {
    header: "سود",
  }),
  columnHelper.accessor("status-pay", {
    header: " وضعیت پرداخت سود",
    cell: () => {
      return (
        <Badge variant="secondary" className="on-primary-color radius-all-full">
          وضعیت
        </Badge>
      );
    },
  }),
  columnHelper.accessor("Refund-status", {
    header: " وضعیت عودت",
    cell: () => {
      return (
        <Badge variant="secondary" className="on-primary-color radius-all-full">
          وضعیت
        </Badge>
      );
    },
  }),

  columnHelper.accessor("veiw", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
