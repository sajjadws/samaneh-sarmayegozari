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
