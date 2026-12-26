// "use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";
import Link from "next/link";
import { Button } from "@/miz/themes/react";
import { IconPlus } from "@tabler/icons-react";
import { routes } from "@/lib/routes/routes";
import { getAllData } from "./actions/crud";

// const testData = [
//   {
//     id: "TK-004",
//     firstName: "TK-001",
//     lastName: "مشکل در ورود عملیات واریز وجه",
//     age: "علی رضایی",
//     status: "1405/01/01",
//     progress: 916,
//   },
//   {
//     id: "TK-005",
//     firstName: "TK-002",
//     lastName: "پیگیری وضعیت سرمایه گذاری",
//     age: "اسما مهدوی",
//     status: "1405/01/03",
//     progress: 988,
//   },
//   {
//     id: "TK-006",
//     firstName: "Hugo",
//     lastName: "Rossi",
//     age: "101",
//     status: "active",
//     progress: 854,
//   },
//   {
//     id: "TK-034",
//     firstName: "Sofia",
//     lastName: "Rossi",
//     age: "10",
//     status: "pending",
//     progress: 222,
//   },
// ];

export default async function Tickets({ searchParams }) {
  const { page, perPage, search = "" } = await searchParams;

  const fetchData = await getAllData({
    page: parseInt(page) ? parseInt(page) : 1,
    perPage: parseInt(perPage) ? parseInt(perPage) : 10,
    q: search || "",
  });
  const fetchedData = fetchData.data;
  const { data, ...otherData } = fetchedData;

  return (
    <div>
      <PageHeader
        title="تیکت‌های پشتیبانی"
        description="ثبت درخواست جدید و پیگیری پاسخ تیکت‌های قبلی"
        className="mb-4"
      />
      <div className="bg-card-color radius-all-small shadow-light d-flex flex-column">
        <div className="d-flex justify-content-space-between align-items-center px-5 pt-5">
          <h2 className="txt-size-mid-title title-text-color font-weight-bold">تیکت‌های شما</h2>
          <Link href={routes.panels.user.tickets.create}>
            <Button>
              <IconPlus />
              تیکت جدید
            </Button>
          </Link>
        </div>

        <Suspense>
          <DataTable
            showRowNumber={false}
            showPagination={false}
            showSearchBox={false}
            showPerPage={false}
            data={data}
            columns={columns}
            className="pt-0"
          />
        </Suspense>
      </div>
    </div>
  );
}
