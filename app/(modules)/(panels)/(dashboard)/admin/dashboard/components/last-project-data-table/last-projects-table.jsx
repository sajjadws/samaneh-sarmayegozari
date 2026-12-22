import { DataTable } from "@/miz/themes/react";
import { IconArrowLeft } from "@tabler/icons-react";
import { columns } from "./components/columns";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";
import { Suspense } from "react";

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

export default function LastProjectsTable({ headerTitle }) {
  return (
    <div className="d-flex flex-column bg-card-color radius-all-normal p-4 shadow-lg">
      <div className="d-flex justify-content-space-between align-items-center px-4">
        <h2 className="font-weight-medium txt-size-normal title-text-color">{headerTitle}</h2>
        <Link href={routes.panels.admin.projects} className="d-flex align-items-center hover-button gap-1">
          <span className="txt-size-small">مشاهده همه</span>
          <IconArrowLeft size={20} stroke={1.2} className="IconArrowLeft" />
        </Link>
      </div>

      <Suspense>
        <DataTable
          className="w-100"
          showPagination={false}
          showSearchBox={false}
          showPerPage={false}
          data={testData}
          columns={columns}
          showRowNumber={false}
        />
      </Suspense>
    </div>
  );
}
