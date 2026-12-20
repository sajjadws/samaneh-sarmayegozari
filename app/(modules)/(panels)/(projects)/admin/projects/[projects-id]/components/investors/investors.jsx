import { DataTable } from "@/miz/themes/react";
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

export default function Investors() {
  return (
    <div className="d-flex flex-column shadow-light radius-all-normal bg-card-color gap-3 p-5">
      <div className="gradient-light-primary radius-all-normal primary-border-right d-flex justify-content-space-between align-items-center px-3 py-3">
        <h3 className="txt-size-title title-text-color font-weight-semi-bold">سرمایه گذاران</h3>
        <span className="secondary-text-color txt-size-subtitle">124 سرمایه گذار</span>
      </div>

      <Suspense>
        <DataTable
          showRowNumber={false}
          showSearchBox={false}
          showPerPage={false}
          data={testData}
          columns={columns}
          className="pt-0"
        />
      </Suspense>
    </div>
  );
}
