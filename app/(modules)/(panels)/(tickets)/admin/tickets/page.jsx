"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";
import { getAllData } from "./actions/crud";

// const testData = [
//   {
//     id: "TK-001",
//     title: "مشکل در ورود عملیات واریز وجه",
//     user: "علی رضایی",
//     date: "1405/01/01",
//     status: "جدید",
//   },
//   {
//     id: "TK-002",
//     title: "پیگیری وضعیت سرمایه گذاری",
//     user: "اسما مهدوی",
//     date: "1405/01/02",
//     status: "بسته شده",
//   },
//   {
//     id: "TK-003",
//     title: "پیگیری برداشت وجه",
//     user: "محمد موسوی",
//     date: "1405/02/11",
//     status: "درحال بررسی",
//   },
//   {
//     id: "TK-004",
//     title: "مشکل در ورود به حساب",
//     user: "محسن میرزایی",
//     date: "1405/02/11",
//     status: "درحال بررسی",
//   },
//   {
//     id: "TK-005",
//     title: "درخواست تغییر ایمیل",
//     user: "میترا زمانی",
//     date: "1405/02/20",
//     status: "درحال بررسی",
//   },
//   {
//     id: "TK-006",
//     title: "مشکل در دریافت پیامک",
//     user: "مهدیه منتظری",
//     date: "1405/07/01",
//     status: "درحال بررسی",
//   },
//   {
//     id: "TK-007",
//     title: "پیگیری وضعیت سرمایه گذاری",
//     user: "فاطمه رضاییان",
//     date: "1405/07/19",
//     status: "درحال بررسی",
//   },
//   {
//     id: "TK-008",
//     title: "خطا در شارژ کیف پول",
//     user: "سهیل سعیدی",
//     date: "1405/07/20",
//     status: "درحال بررسی",
//   },
//   {
//     id: "TK-009",
//     title: "درخواست تغییر ایمیل",
//     user: "علی رهبری",
//     date: "1405/08/10",
//     status: "درحال بررسی",
//   },
//   {
//     id: "TK-010",
//     title: "مشکل در ورود به سامانه",
//     user: "حسین شریفی",
//     date: "1405/08/11",
//     status: "درحال بررسی",
//   },
// ];

const selectors = [
  {
    title: "وضعیت",
    queryTitle: " status",
    options: [
      {
        title: "جدید",
        value: "new",
      },
      {
        title: "بسته شده",
        value: "closeed",
      },
      {
        title: "در حال بررسی",
        value: "in-proggress",
      },
    ],
  },
];

export default async function TicketsManagementPage({ searchParams }) {
  const { page, perPage, search = "" } = await searchParams;

  const fetchData = await getAllData({
    page: parseInt(page) ? parseInt(page) : 1,
    perPage: parseInt(perPage) ? parseInt(perPage) : 10,
    q: search || "",
  });
  const fetchedData = fetchData.data;
  const { data, ...otherData } = fetchedData;

  return (
    <>
      <PageHeader
        title="تیکت‌های پشتیبانی"
        description="بررسی درخواست‌های کاربران و مدیریت پاسخ‌گویی به آن‌ها"
        className="mb-4"
      />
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
