"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

const columnHelper = createColumnHelper();

export const columns = columnHelper.columns([
  columnHelper.accessor("firstName", {
    header: "ردیف",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "نام و نام خانوادگی",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "مسمت در تیم",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "تخصص",
  }),
  columnHelper.accessor((row) => row.lastName, {
    header: "شرح مسئولیت",
  }),
  columnHelper.accessor("progress", {
    header: "عملیات",
    cell: (cellData) => <CellActions cellData={cellData} />,
  }),
]);
