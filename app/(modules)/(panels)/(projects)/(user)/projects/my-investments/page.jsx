"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";

const testData = [
  {
    ProjectTitle: "توسعه گلخانه",
    InvestmentAmount: "1/000/000/000",
    date: "1405/01/01",
    status: true,
    Profit: 0,
  },
  {
    ProjectTitle: "تولید داروی گیاهی",
    InvestmentAmount: "50/000/000",
    date: "1405/01/01",
    status: false,
    Profit: 0,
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
