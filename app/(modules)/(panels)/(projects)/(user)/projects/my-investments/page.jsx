"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";

const testData = [
  {
    projectTitle: "توسعه گلخانه",
    investmentAmount: "1/000/000/000",
    date: "1405/01/01",
    profit: 0,
    projectStatus: "in_progress",
    statusPay: "fundraising",
    refundStatus: "completed",
  },
  {
    projectTitle: "تولید داروی گیاهی",
    investmentAmount: "50/000/000",
    date: "1405/01/01",
    profit: 0,
    projectStatus: "in_progress",
    statusPay: "fundraising",
    refundStatus: "completed",
  },
  {
    projectTitle: "تولید داروی گیاهی",
    investmentAmount: "50/000/000",
    date: "1405/01/01",
    profit: 0,
    projectStatus: "in_progress",
    statusPay: "fundraising",
    refundStatus: "completed",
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
    <>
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
          showRowNumber={false}
          showPerPage={false}
        />
      </Suspense>
    </>
  );
}
