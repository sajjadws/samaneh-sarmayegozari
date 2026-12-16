import { DataTable, PageHeader } from "@/miz/themes/react";
import { Suspense } from "react";
import { columns } from "./components/columns";

const data = [
  {
    id: 1,
    title: "متن سطر",
    fundedAmount: "متن سطر",
    targetAmount: "متن سطر",
    investorCount: 100,
    projectStatus: "in_progress",
  },
  {
    id: 2,
    title: "متن سطر",
    fundedAmount: "متن سطر",
    targetAmount: "متن سطر",
    investorCount: 0,
    projectStatus: "fundraising",
  },
  {
    id: 3,
    title: "متن سطر",
    fundedAmount: "متن سطر",
    targetAmount: "متن سطر",
    investorCount: 0,
    projectStatus: "completed",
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

export default function AdminFinancialPage() {
  return (
    <>
      <PageHeader
        className="mb-8"
        title={"مدیریت طرح ها"}
        description={"مدیریت طرح های سرمایه گذاری، بررسی، تایید و مدیریت طرح های ثبت شده"}
      />
      <Suspense>
        <DataTable
          selectors={selectors}
          showRowNumber={false}
          className="radius-all-small shadow-light"
          columns={columns}
          data={data}
          showPerPage={false}
        />
      </Suspense>
    </>
  );
}
