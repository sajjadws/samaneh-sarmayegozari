"use client";

import { Suspense, useState } from "react";
import { DataTable } from "@/miz/themes/react";
import { columns as createColumns } from "./components/columns";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
import { Button } from "@/miz/themes/react";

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
    <>
      <Suspense>
        <DataTable
          className="bg-color"
          columns={tableColumns}
          data={permissions}
          showRowNumber={false}
          showPerPage={false}
          showPagination={false}
          showSearchBox={false}
        />
      </Suspense>
      <div className="d-flex justify-content-end gap-3">
        <Button variant="outline">انصراف</Button>
        <SubmitButton title="ایجاد حساب" className="txt-size-normal py-5" />
      </div>
    </>
  );
}
