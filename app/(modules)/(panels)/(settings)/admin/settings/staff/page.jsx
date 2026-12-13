import { DataTable, PageHeader } from "@/miz/themes/react";
import { Suspense } from "react";
import { columns } from "./components/columns";
import CraeteStaff from "./components/create-staff";
import "@/sass/pages/_staff.scss";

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

export default function StaffManagement() {
  return (
    <div className="d-flex flex-column gap-6">
      <PageHeader title="مدیریت کارکنان" description="مدیریت حساب‌ها و نقش‌های کاربران سامانه" />
      <div className="d-flex justify-content-end">
        <CraeteStaff />
      </div>

      <Suspense>
        <DataTable
          className="bg-card-color radius-all-small shadow-light"
          data={testData}
          columns={columns}
          showRowNumber={false}
          showPerPage={false}
        />
      </Suspense>
    </div>
  );
}
