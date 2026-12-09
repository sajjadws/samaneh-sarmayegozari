"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";

const testData = [
  {
    role: "ادمین",
    description: "مدیریت سامانه",
  },
  {
    role: "ناظر",
    description: "نظارت بر بخش‌های مجاز",
  },
  {
    role: "کاربر",
    description: "استفاده از پنل کاربری",
  },
];

export default function TicketsManagementPage() {
  return (
    <>
      <PageHeader title="تیکت‌های پشتیبانی" description="بررسی درخواست‌های کاربران و مدیریت پاسخ‌گویی به آن‌ها" />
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
