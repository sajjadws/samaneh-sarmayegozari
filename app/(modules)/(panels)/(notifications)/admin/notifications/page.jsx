import { DataTable, PageHeader } from "@/miz/themes/react";
import { Suspense } from "react";
import { columns } from "./components/columns";

const data = [
  {
    id: 1,
    title: "متن سطر",
    description: "کاربر “ علی رستمی “ در سامانه ثبت نام کرد.",
    time: "1405/01/01",
    status: "read",
  },
  {
    id: 2,
    title: "متن سطر",
    description: "طرح” توسعه نیروگاه خورشیدی” توسط کاربر جدید ثبت شد.",
    time: "1405/01/01",
    status: "unread",
  },
  {
    id: 3,
    title: "متن سطر",
    description: "کاربر “ سارا اسدی” پرسش جدیدی درباره طرح” توسعه نیروگاه خور....",
    time: "1405/01/01",
    status: "read",
  },
];

export default function AdminNotificationsPage() {
  return (
    <div className="d-flex flex-column gap-6">
      <PageHeader title={"اعلان ها"} description={"مشاهده و مدیریت اعلان ها"} />
      <Suspense>
        <DataTable
          showRowNumber={false}
          className="radius-all-small shadow-light"
          columns={columns}
          data={data}
          showPerPage={false}
          showSearchBox={false}
          showPagination={false}
        />
      </Suspense>
    </div>
  );
}
