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
  {
    title: "مبلغ تامین شده",
    queryTitle: "fundedAmount",
    options: [
      {
        title: "همه مبالغ",
        value: "all",
      },
      {
        title: "بدون تامین مالی",
        value: "no_funding",
      },
      {
        title: "کمتر از 500 میلیون",
        value: "under_500_million",
      },
      {
        title: "500 میلیون تا 2 میلیارد",
        value: "500_million_to_2_billion",
      },
      {
        title: "بیشتر از 2 میلیارد",
        value: "over_2_billion",
      },
    ],
  },
  {
    title: "مبلغ هدف تامین مالی",
    queryTitle: "targetAmount",
    options: [
      {
        title: "همه مبالغ",
        value: "all",
      },
      {
        title: "کمتر از 1 میلیارد",
        value: "under_1_billion",
      },
      {
        title: "1 تا 5 میلیارد",
        value: "1_to_5_billion",
      },
      {
        title: "5 تا 7 میلیارد",
        value: "5_to_7_billion",
      },
      {
        title: "بیشتر از 7 میلیارد",
        value: "over_7_billion",
      },
    ],
  },
];

export default function AdminNotificationsPage(){
  return (
    <>
      <PageHeader className="mb-8" title={"اعلان ها"} description={"مشاهده و مدیریت اعلان های حساب کاربری"}/>
      <Suspense>
        <DataTable
          selectors={selectors}
          showRowNumber={false}
          className="radius-all-small shadow-1"
          columns={columns}
          data={data}
          showPerPage={false}
        />
      </Suspense>
    </>
  );
}