import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";
import { getAllData } from "./actions/crud";
import { createLog } from "@/lib/actions/helps/create-log";


export default async function LogsManagementPage({ searchParams }) {
  const { page, perPage, search = "", role } = await searchParams;

  const fetchData = await getAllData({
    page: parseInt(page) ? parseInt(page) : 1,
    perPage: parseInt(perPage) ? parseInt(perPage) : 10,
    q: search || "",
    role: role || null,
  });
  const fetchedData = fetchData.data;
  const { data, ...otherData } = fetchedData;

  return (
    <>
      <PageHeader
        className="mb-8"
        title="مدیریت لاگ ها"
        description="مشاهده و پیگیری سوابق فعالیت‌ها و تغییرات انجام‌شده در سامانه"
      />
      <Suspense>
        <DataTable
          className="bg-card-color radius-all-small shadow-light"
          data={data}
          columns={columns}
          showRowNumber={false}
          showPerPage={false}
        />
      </Suspense>
    </>
  );
}
