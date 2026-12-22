import { DataTable } from "@/miz/themes/react";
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

export default function FinancialInfo() {
  return (
    <div className="d-flex flex-column shadow-light radius-all-normal bg-card-color p-5">
      <h3 className="txt-size-title title-text-color font-weight-semi-bold gradient-light-primary radius-all-normal primary-border-right px-3 py-3">
        اطلاعات مالی
      </h3>
      <Suspense>
        <DataTable
          selectors={false}
          showRowNumber={false}
          className=""
          columns={columns}
          data={data}
          showPerPage={false}
          showPagination={false}
        />
      </Suspense>
    </div>
  );
}
