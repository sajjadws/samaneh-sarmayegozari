"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";
import "./_style.scss";

const testData = [
  { id: 1, fullName: "محسن میرزایی", phoneNumber: "09123456789" },
  { id: 2, fullName: "علی رضایی", phoneNumber: "09123456789" },
  { id: 3, fullName: "میترا زمانی", phoneNumber: "09123456789" },
  { id: 4, fullName: "زهرا آملی", phoneNumber: "09123456789" },
  { id: 5, fullName: "وحید سلجوقی", phoneNumber: "09123456789" },
  { id: 6, fullName: "ابراهیم شیروانی", phoneNumber: "09123456789" },
  { id: 7, fullName: "محمد موسوی", phoneNumber: "09123456789" },
  { id: 8, fullName: "فاطمه رضایی", phoneNumber: "09123456789" },
  { id: 9, fullName: "فاطمه حقانی", phoneNumber: "09123456789" },
  { id: 10, fullName: "اسما مهدوی", phoneNumber: "09123456789" },
  { id: 11, fullName: "مریم احمدی", phoneNumber: "09123456789" },
  { id: 12, fullName: "امیر محمدی", phoneNumber: "09123456789" },
];

const selectors = [
  {
    title: "احراز هویت",
    queryTitle: "Identity Verification",
    options: [
      {
        title: "تأیید شده",
        value: "approved",
      },
      {
        title: "رد شده",
        value: "under Review",
      },
      {
        title: "در حال بررسی",
        value: "Rejected",
      },
    ],
  },
  {
    title: "وضعیت حساب",
    queryTitle: "Account Status",
    options: [
      {
        title: "فعال",
        value: "Active",
      },
      {
        title: "غیر فعال",
        value: "Inactive",
      },
    ],
  },
];

export default function UsersManagementPage() {
  return (
    <>
      <PageHeader className="mb-8" title="مدیریت کاربران" description="مشاهده اطلاعات کاربران، بررسی وضعیت حساب و احراز هویت" />
      <Suspense>
        <DataTable
          className="bg-card-color radius-all-small shadow-light"
          showPerPage={false}
          data={testData}
          columns={columns}
          selectors={selectors}
          showRowNumber={false}
        />
      </Suspense>
    </>
  );
}
