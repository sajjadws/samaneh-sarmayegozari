// import { DataTable, PageHeader } from "@/miz/themes/react";
// import { Suspense } from "react";
// import { columns } from "./components/columns";

// const data = [
//   {
//     id: 1,
//     title: "پروژه مسکن آریا",
//     fundedAmount: "",
//     targetAmount: "",
//     progressPercentage: 100,
//     publicationStatus: "approved",
//   },
//   {
//     id: 2,
//     title: "توسعه بازار نوین",
//     fundedAmount: "",
//     targetAmount: "",
//     progressPercentage: 0,
//     publicationStatus: "rejected",
//   },
//   {
//     id: 3,
//     title: "نیروگاه خورشیدی آفتاب",
//     fundedAmount: "",
//     targetAmount: "",
//     progressPercentage: 0,
//     publicationStatus: "pending",
//   },
// ];

// const selectors = [
//   {
//     title: "وضعیت انتشار",
//     queryTitle: "publicationStatus",
//     options: [
//       {
//         title: "تایید شده",
//         value: "approved",
//       },
//       {
//         title: "رد شده",
//         value: "rejected",
//       },
//       {
//         title: "در حال بررسی",
//         value: "pending",
//       },
//     ],
//   },
//   {
//     title: "وضعیت طرح",
//     queryTitle: "projectStatus",
//     options: [
//       {
//         title: "در حال اجرا",
//         value: "in_progress",
//       },
//       {
//         title: "در حال جذب سرمایه",
//         value: "fundraising",
//       },
//       {
//         title: "تمام شده",
//         value: "completed",
//       },
//     ],
//   },
//   {
//     title: "مبلغ هدف تامین مالی",
//     queryTitle: "targetAmount",
//     options: [
//       {
//         title: "همه مبالغ",
//         value: "all",
//       },
//       {
//         title: "کمتر از 1 میلیارد",
//         value: "less_than_1_billion",
//       },
//       {
//         title: "1 تا 5 میلیارد",
//         value: "1_to_5_billion",
//       },
//       {
//         title: "5 تا 7 میلیارد",
//         value: "5_to_7_billion",
//       },
//       {
//         title: "بیشتر از 7 میلیارد",
//         value: "greater_than_7_billion",
//       },
//     ],
//   },
// ];

// export default function AdminProjectPage() {
//   return (
//     <>
//       <PageHeader className="mb-8" title={"مدیریت طرح ها"} description={"مدیریت طرح های سرمایه گذاری، بررسی، تایید و مدیریت طرح های ثبت شده"}/>
//       <Suspense>
//         <DataTable selectors={selectors} showRowNumber={false} className="radius-all-small shadow-1" columns={columns} data={data} showPerPage={false}/>
//       </Suspense>
//     </>
//   );
// }





import { DataTable, PageHeader } from "@/miz/themes/react";
import { Suspense } from "react";
import { columns } from "./components/columns";
import { getAllData } from "./actions/crud";

const selectors = [
  {
    title: "وضعیت طرح",
    queryTitle: "status",
    options: [
      {
        title: "در حال بررسی",
        value: "pending",
      },
      {
        title: "تایید شده",
        value: "approved",
      },
      {
        title: "رد شده",
        value: "rejected",
      },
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
    title: "مبلغ هدف تامین مالی",
    queryTitle: "targetAmount",
    options: [
      {
        title: "همه مبالغ",
        value: "all",
      },
      {
        title: "کمتر از 1 میلیارد",
        value: "less_than_1_billion",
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
        value: "greater_than_7_billion",
      },
    ],
  },
];

export default async function AdminProjectPage({ searchParams }) {
  const {
    page,
    perPage,
    search = "",
    status = "",
    targetAmount = "",
  } = await searchParams;

  const fetchData = await getAllData({
    page: parseInt(page) || 1,
    perPage: parseInt(perPage) || 10,
    q: search,
    status,
    targetAmount,
  });

  if (!fetchData?.ok) {
    throw new Error(fetchData?.message || "خطا در دریافت اطلاعات طرح‌ها");
  }

  const { data } = fetchData.data;

  return (
    <>
      <PageHeader
        className="mb-8"
        title="مدیریت طرح‌ها"
        description="مدیریت طرح‌های سرمایه‌گذاری، بررسی، تایید و مدیریت طرح‌های ثبت شده"
      />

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