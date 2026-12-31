import { Button, DataTable, PageHeader } from "@/miz/themes/react";
import { columns } from "./components/columns";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";
import { Suspense } from "react";
import { getAllData } from "./actions/crud";

export default async function LogsManagementPage({ searchParams }) {
  const { page, perPage, search = "" } = await searchParams;

  const fetchData = await getAllData({
    page: parseInt(page) ? parseInt(page) : 1,
    perPage: parseInt(perPage) ? parseInt(perPage) : 10,
    q: search || "",
  });
  const fetchedData = fetchData.data;
  const { data, ...otherData } = fetchedData;

  const selectors = [
    {
      title: "وضعیت طرح",
      queryTitle: "projectStatus",
      options: [
        {
          title: "در حال اجرا",
          value: "in_progress",
        },
        {
          title: "در حال جذب سرمایه",
          value: "fundraising",
        },
        {
          title: "تمام شده",
          value: "completed",
        },
      ],
    },
  ];

  return (
    <div className="d-flex flex-column gap-6">
      <PageHeader
        title="طرح‌های ثبت شده من"
        description="مشاهده وضعیت بررسی و پیگیری طرح‌هایی که برای جذب سرمایه ثبت کرده‌اید"
      />

      <Suspense>
        <DataTable
          data={data}
          columns={columns}
          selectors={selectors}
          className="radius-all-small shadow-light"
          showPerPage={false}
          modalContent={
            <div className="d-flex justify-content-end">
              <Link href={routes.panels.user.projects.myProjects.create}>
                <Button>
                  <IconPlus />
                  ایجاد طرح جدید
                </Button>
              </Link>
            </div>
          }
        />
      </Suspense>
    </div>
  );
}
