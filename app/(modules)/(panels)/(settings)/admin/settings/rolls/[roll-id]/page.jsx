"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";
import { useState } from "react";

const testData = [
  {
    key: "plans",
    title: "مدیریت طرح‌ها",
    view: true,
    create: true,
    edit: false,
    delete: false,
  },
  {
    key: "employees",
    title: "مدیریت کارمندان",
    view: true,
    create: false,
    edit: false,
    delete: false,
  },
  {
    key: "finance",
    title: "مدیریت مالی",
    view: true,
    create: true,
    edit: true,
    delete: false,
  },
  {
    key: "tickets",
    title: "تیکت‌های پشتیبانی",
    view: true,
    create: false,
    edit: true,
    delete: false,
  },
  {
    key: "reports",
    title: "گزارش‌ها",
    view: true,
    create: true,
    edit: true,
    delete: true,
  },
];

export default function RollsManagementPage() {
  return (
    <div className="d-flex flex-column gap-8">
      <PageHeader title="مدیریت نقش‌ها و سطح دسترسی" description="تنظیم دسترسی‌های هر نقش به بخش‌های مختلف سامانه" />
      <Suspense>
        <DataTable
          className="bg-card-color radius-all-small shadow-light"
          data={testData}
          columns={columns}
          showRowNumber={false}
          showPerPage={false}
          showSearchBox={false}
        />
      </Suspense>
    </div>
  );
}
