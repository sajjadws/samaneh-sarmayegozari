import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: "شناسه",
  }),
  columnHelper.accessor("user.name", {
    header: "کاربر",
  }),
  columnHelper.accessor("description", {
    header: "توضیحات",
  }),
  columnHelper.accessor("date", {
    header: "تاریخ",
  }),
]);
