"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Badge } from "@/miz/themes/react/badge/badge";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "نام و نام خانوادگی",
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: "lastName",
    header: "مبلغ سرمایه گذاری",
  }),
  columnHelper.accessor("status", {
    header: "تعداد سهم",
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
