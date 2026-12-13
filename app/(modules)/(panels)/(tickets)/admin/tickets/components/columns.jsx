import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: "شناسه",
  }),
  columnHelper.accessor("name", {
    header: "کاربر",
  }),
  columnHelper.accessor("activity", {
    header: "توضیحات",
  }),
  columnHelper.accessor("date", {
    header: "تاریخ",
  }),
]);
