import { DataTable, PageHeader } from "@/miz/themes/react";
import { Suspense } from "react";
import { columns } from "./components/columns";

const data = [
  {
    id: 1,
    title: "پروژه مسکن آریا",
    fundedAmount: "",
    targetAmount: "",
    progressPercentage: 100,
    publicationStatus: "approved",
  },
  {
    id: 2,
    title: "توسعه بازار نوین",
    fundedAmount: "",
    targetAmount: "",
    progressPercentage: 0,
    publicationStatus: "rejected",
  },
  {
    id: 3,
    title: "نیروگاه خورشیدی آفتاب",
    fundedAmount: "",
    targetAmount: "",
    progressPercentage: 0,
    publicationStatus: "pending",
  },
];

export default function AdminProjectPage() {
  return (
    <>
      <PageHeader className="mb-8" title={"مدیریت طرح ها"} description={"مدیریت طرح های سرمایه گذاری، بررسی، تایید و مدیریت طرح های ثبت شده"}/>
      <Suspense>
        <DataTable className="radius-all-small shadow-1" columns={columns} data={data} showPerPage={false}/>
      </Suspense>
    </>
  );
}
