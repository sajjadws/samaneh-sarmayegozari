"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";

const testData = [
  {
    id: 1040,
    name: "علی رضایی",
    activity: "ورود موفق به سامانه",
    date: "1405/01/05",
  },
  {
    id: 1041,
    name: "محمد موسوی",
    activity: "تغییر رمز عبور",
    date: "1405/07/01",
  },
  {
    id: 1042,
    name: "سارا احمدی",
    activity: "ایجاد طرح سرمایه گذاری جدید",
    date: "1405/07/11",
  },
  {
    id: 1043,
    name: "مهدی میرزایی",
    activity: "ویرایش اطلاعات پروفایل",
    date: "1405/07/15",
  },
  {
    id: 1044,
    name: "سهیل امینی",
    activity: "ویرایش اطلاعات بانکی",
    date: "1405/07/15",
  },
  {
    id: 1045,
    name: "میترا زمانی",
    activity: "تغییر شماره موبایل",
    date: "1405/08/01",
  },
  {
    id: 1046,
    name: "علی ضیایی",
    activity: "ایجاد طرح سرمایه گذاری جدید",
    date: "1405/08/03",
  },
  {
    id: 1047,
    name: "فاطمه افضلی",
    activity: "مشارکت در طرح سرمایه گذاری",
    date: "1405/08/10",
  },
  {
    id: 1048,
    name: "مهدیه منتظری",
    activity: "تغییر رمز عبور",
    date: "1405/08/11",
  },
  {
    id: 1049,
    name: "آیدا افروغ",
    activity: "ویرایش اطلاعات پروفایل",
    date: "1405/08/12",
  },
];

export default function LogsManagementPage() {
  return (
    <>
      <PageHeader className="mb-8" title="مدیریت لاگ ها" description="مشاهده و پیگیری سوابق فعالیت‌ها و تغییرات انجام‌شده در سامانه" />
      <Suspense>
        <DataTable
          className="bg-card-color radius-all-small shadow-light"
          showPerPage={false}
          data={testData}
          columns={columns}
          showRowNumber={false}
        />
      </Suspense>
    </>
  );
}
