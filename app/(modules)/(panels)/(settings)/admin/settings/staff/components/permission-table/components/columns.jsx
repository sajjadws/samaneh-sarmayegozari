import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cell-action";

const columnHelper = createColumnHelper();

export const columns = (selectedPermissions, handlePermissionChange) => [
  columnHelper.accessor("title", {
    header: "بخش",
    cell: (info) => info.getValue(),
  }),

  ...[
    { id: "view", title: "مشاهده" },
    { id: "create", title: "ایجاد" },
    { id: "edit", title: "ویرایش" },
    { id: "delete", title: "حذف" },
  ].map((action) =>
    columnHelper.display({
      id: action.id,
      header: action.title,

      cell: ({ row }) => (
        <CellActions
          permission={row.original}
          action={action}
          checked={!!selectedPermissions[row.original.id]?.[action.id]}
          onChange={(checked) => handlePermissionChange(row.original.id, action.id, checked)}
        />
      ),
    }),
  ),
];
