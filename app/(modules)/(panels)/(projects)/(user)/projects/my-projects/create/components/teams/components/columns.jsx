"use client";

import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-actions";

const columnHelper = createColumnHelper();
export const getColumns = (setDataTeam) => {
  return columnHelper.columns([
    columnHelper.accessor("user.name", {
      header: "نام و نام خانوادگی",
    }),
    columnHelper.accessor("post", {
      header: "سمت در تیم",
    }),
    columnHelper.accessor("expertise", {
      header: "تخصص",
    }),
    columnHelper.accessor("descriptionResponsibility", {
      header: "شرح مسئولیت",
    }),
    columnHelper.accessor("display", {
      header: "عملیات",
      cell: ({ row }) => <CellActions setDataTeam={setDataTeam} cellData={row.original} />,
    }),
  ]);
};
