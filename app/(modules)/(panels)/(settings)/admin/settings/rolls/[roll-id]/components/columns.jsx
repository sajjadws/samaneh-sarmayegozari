import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";

const columnHelper = createColumnHelper();

const permissions = ["view", "create", "edit", "delete"];

export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "بخش",
  }),

  ...permissions.map((permission) =>
    columnHelper.accessor((row) => row[permission], {
      id: permission,
      header: permission,
      cell: ({ row }) => <CellActions value={row.original[permission]} />,
    }),
  ),
]);
