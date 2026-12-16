"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";

const testData = [
  {
    id: 1,
    role: "ادمین",
    description: "مدیریت سامانه",
  },
  {
    id: 2,
    role: "ناظر",
    description: "نظارت بر بخش‌های مجاز",
  },
  {
    id: 3,
    role: "کاربر",
    description: "استفاده از پنل کاربری",
  },
];

export default function RollsManagementPage() {
  return (
    <>
      <PageHeader className="mb-8" title="مدیریت نقش‌ها و سطح دسترسی" description="تنظیم دسترسی‌های هر نقش به بخش‌های مختلف سامانه" />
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
    </>
  );
}
