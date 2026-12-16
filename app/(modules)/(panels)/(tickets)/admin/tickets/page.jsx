"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";

const testData = [
  {
    firstName: "TK-001",
    lastName: "مشکل در ورود عملیات واریز وجه",
    age: "علی رضایی",
    status: "1405/01/01",
    progress: 916,
  },
  {
    firstName: "TK-002",
    lastName: "پیگیری وضعیت سرمایه گذاری",
    age: "اسما مهدوی",
    status: "1405/01/03",
    progress: 988,
  },
  {
    firstName: "Hugo",
    lastName: "Rossi",
    age: "101",
    status: "active",
    progress: 854,
  },
  {
    firstName: "Sofia",
    lastName: "Rossi",
    age: "10",
    status: "pending",
    progress: 222,
  },
];

const selectors = [
  {
    title: "زمان درخواست",
    queryTitle: "hossein",
    options: [
      {
        title: "امروز",
        value: "one",
      },
      {
        title: "7روز بعد",
        value: "o21",
      },
      {
        title: "3روز بعد",
        value: "21",
      },
    ],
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
          selectors={selectors}
          showRowNumber={false}
        />
      </Suspense>
    </>
  );
}
