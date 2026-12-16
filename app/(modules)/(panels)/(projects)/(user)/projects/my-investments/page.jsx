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
    title: "وضعیت طرح",
    queryTitle: "ProjectStatus",
    options: [
      {
        title: "در حال اجرا",
        value: "InProgress",
      },
      {
        title: "در حال جذب سرمایه",
        value: "Fundraising",
      },
      {
        title: "تمام شده",
        value: "Completed",
      },
    ],
  },
];

export default function TicketsManagementPage() {
  return (
    <div className="d-flex flex-column gap-8">
      <PageHeader
        className="mb-8"
        title="سرمایه گذاری‌های من"
        description="مشاهده جزئیات سرمایه‌گذاری‌های انجام‌شده و پیگیری وضعیت طرح‌هایی که در آن‌ها سرمایه‌گذاری کرده‌اید"
      />
      <Suspense>
        <DataTable
          className="bg-card-color radius-all-small shadow-light"
          data={testData}
          columns={columns}
          selectors={selectors}
          showPerPage={false}
          showRowNumber={false}
        />
      </Suspense>
    </div>
  );
}
