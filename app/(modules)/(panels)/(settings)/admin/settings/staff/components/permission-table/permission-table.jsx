"use client";

import { useState } from "react";
import { DataTable } from "@/miz/themes/react";
import { columns as createColumns } from "./components/columns";

const permissions = [
  { id: "projects", title: "مدیریت طرح ها" },
  { id: "staff", title: "مدیریت کارکنان" },
  { id: "finance", title: "مدیریت مالی" },
  { id: "tickets", title: "تیکت های پشتیبانی" },
  { id: "reports", title: "گزارش ها" },
];

export default function PermossionTable() {
  const [selectedPermissions, setSelectedPermissions] = useState({});

  const handlePermissionChange = (rowId, action, checked) => {
    setSelectedPermissions((prev) => ({
      ...prev,
      [rowId]: {
        ...prev[rowId],
        [action]: checked,
      },
    }));
  };

  const tableColumns = createColumns(selectedPermissions, handlePermissionChange);

  return (
    <DataTable
      className="bg-card-color radius-all-small shadow-light"
      columns={tableColumns}
      data={permissions}
      showRowNumber={false}
      showPerPage={false}
      showPagination={false}
      showSearchBox={false}
    />
  );
}
