import { createColumnHelper } from "@tanstack/react-table";
import CellActions from "./cellactions";
import { Checkbox } from "@/miz/themes/react/checkbox/checkbox";

const columnHelper = createColumnHelper();
// const [permissions, setPermissions] = useState(initialPermissions);

export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "بخش",
  }),
  columnHelper.accessor("view", {
    header: "مشاهده",
  }),
  columnHelper.accessor("create", {
    header: "ایجاد",
  }),
  columnHelper.accessor("edit", {
    header: "ویرایش",
  }),
  columnHelper.accessor("delete", {
    header: "حذف",
    cell: (CellData) => <CellActions CellData={CellData} />,
  }),

  // columnHelper.accessor("progress", {
  //   header: "عملیات",
  //   cell: (cellData) => <CellActions cellData={cellData} />
  // }),
]);
// <Checkbox checked={row.view} onChange={(e) => handlePermissionChange(row.key, "view", e.target.checked)} />
