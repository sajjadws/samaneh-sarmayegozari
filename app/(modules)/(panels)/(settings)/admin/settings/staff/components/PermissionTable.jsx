"use client";

import { useState } from "react";

const permissions = [
  { id: "projects", title: "مدیریت طرح ها" },
  { id: "staff", title: "مدیریت کارکنان" },
  { id: "finance", title: "مدیریت مالی" },
  { id: "tickets", title: "تیکت های پشتیبانی" },
  { id: "reports", title: "گزارش ها" },
];

const actions = [
  { id: "view", title: "مشاهده" },
  { id: "create", title: "ایجاد" },
  { id: "edit", title: "ویرایش" },
  { id: "delete", title: "حذف" },
];

export default function PermissionTable() {
  const [selectedPermissions, setSelectedPermissions] = useState({});

  const handlePermissionChange = (row, action, checked) => {
    setSelectedPermissions((prev) => ({
      ...prev,
      [row]: {
        ...prev[row],
        [action]: checked,
      },
    }));
  };

  const handleSubmit = () => {
    console.log(selectedPermissions);
  };

  return (
    <div className="permission-wrapper" dir="rtl">
      <table className="permission-table">
        <thead>
          <tr>
            <th>بخش</th>
            {actions.map((action) => (
              <th key={action.id}>{action.title}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {permissions.map((permission) => (
            <tr key={permission.id}>
              <td>{permission.title}</td>

              {actions.map((action) => (
                <td key={action.id}>
                  <input
                    type="checkbox"
                    checked={!!selectedPermissions[permission.id]?.[action.id]}
                    onChange={(e) => handlePermissionChange(permission.id, action.id, e.target.checked)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button type="button" className="permission-submit" onClick={handleSubmit}>
        ذخیره دسترسی ها
      </button>
    </div>
  );
}
