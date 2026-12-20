import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";
import { Badge } from "@/miz/themes/react";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("role", {
    header: "نقش",
  }),
  columnHelper.accessor("description", {
    header: "توضیحات",
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
