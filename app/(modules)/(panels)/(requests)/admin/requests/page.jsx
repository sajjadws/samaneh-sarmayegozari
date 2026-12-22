"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";

const testData = [
  {
    tracking_code: "WP-405060",
    title: "افزایش موجودی",
    date: "1405/01/01",
    status: "approved",
  },
  {
    tracking_code: "WP-405070",
    title: "تسویه حساب",
    date: "1405/01/01",
    status: "rejected",
  },
  {
    tracking_code: "WP-405040",
    title: "تسویه حساب",
    date: "1405/01/01",
    status: "pending",
  },
];

export default function UserRequestsPage() {
  return (
    <>
      <PageHeader title="مدیریت درخواست‌ها" description="بررسی و مدیریت درخواست‌های مالی کاربران" className="mb-8" />

      <Suspense>
        <DataTable
          className="radius-all-small shadow-1"
          data={testData}
          columns={columns}
          showRowNumber={false}
          showPerPage={false}
        />
      </Suspense>
    </>
  );
}
