import { Button, DataTable, PageHeader } from "@/miz/themes/react";
import { columns } from "./components/columns";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";
import { Suspense } from "react";

const testData = [
  {
    id: 1,
    title: "پروژه مسکن آریا",
    amountAttracted: 2500000000,
    projectStatus: "in_progress",
    profit: 450000000,
    profitPaymentStatus: "completed",
    refundStatus: "in_progress",
    progress: 75,
  },
  {
    id: 2,
    title: "توسعه بازار نوین",
    amountAttracted: 1800000000,
    projectStatus: "fundraising",
    profit: 320000000,
    profitPaymentStatus: "in_progress",
    refundStatus: "fundraising",
    progress: 40,
  },
  {
    id: 3,
    title: "نیروگاه خورشیدی آفتاب",
    amountAttracted: 5000000000,
    projectStatus: "completed",
    profit: 850000000,
    profitPaymentStatus: "completed",
    refundStatus: "completed",
    progress: 100,
  },
  {
    id: 4,
    title: "مجتمع تجاری پارسیان",
    amountAttracted: 3200000000,
    projectStatus: "in_progress",
    profit: 560000000,
    profitPaymentStatus: "fundraising",
    refundStatus: "in_progress",
    progress: 60,
  },
  {
    id: 5,
    title: "پروژه فناوری هوشمند",
    amountAttracted: 900000000,
    projectStatus: "fundraising",
    profit: 120000000,
    profitPaymentStatus: "in_progress",
    refundStatus: "fundraising",
    progress: 25,
  },
];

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

export default function MyProjects() {
  return (
    <div className="d-flex flex-column gap-6">
      <PageHeader
        title="طرح‌های ثبت شده من"
        description="مشاهده وضعیت بررسی و پیگیری طرح‌هایی که برای جذب سرمایه ثبت کرده‌اید"
      />

      <Suspense>
        <DataTable
          data={testData}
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
