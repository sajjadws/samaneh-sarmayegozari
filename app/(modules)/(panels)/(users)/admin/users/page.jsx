"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";

const testData = [
  {
    id: 1,
    fullName: "علی محمدی",
    phoneNumber: "09121234567",
    loginDate: "1405/09/15",
    accountStatus: "active",
    status: "approved",
    progress: 1,
  },
  {
    id: 2,
    fullName: "سارا احمدی",
    phoneNumber: "09123456789",
    loginDate: "1405/09/18",
    accountStatus: "inactive",
    status: "pending",
    progress: 2,
  },
  {
    id: 3,
    fullName: "رضا کریمی",
    phoneNumber: "09351234567",
    loginDate: "1405/09/19",
    accountStatus: "active",
    status: "rejected",
    progress: 3,
  },
  {
    id: 4,
    fullName: "مریم رضایی",
    phoneNumber: "09199876543",
    loginDate: "1405/09/20",
    accountStatus: "active",
    status: "pending",
    progress: 4,
  },
  {
    id: 5,
    fullName: "حسین موسوی",
    phoneNumber: "09361234567",
    loginDate: "1405/09/21",
    accountStatus: "inactive",
    status: "approved",
    progress: 5,
  },
  {
    id: 6,
    fullName: "نگار حسینی",
    phoneNumber: "09121112233",
    loginDate: "1405/09/22",
    accountStatus: "active",
    status: "approved",
    progress: 6,
  },
  {
    id: 7,
    fullName: "امیر جعفری",
    phoneNumber: "09357778899",
    loginDate: "1405/09/23",
    accountStatus: "inactive",
    status: "rejected",
    progress: 7,
  },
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

export default function TicketsManagementPage() {
  return (
    <>
      <PageHeader
        className="mb-8"
        title="مدیریت کاربران"
        description="مشاهده اطلاعات کاربران، بررسی وضعیت حساب و احراز هویت"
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
