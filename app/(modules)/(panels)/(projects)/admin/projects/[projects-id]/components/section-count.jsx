import { IconChartHistogram, IconCoins, IconStack2 } from "@tabler/icons-react";

import Count from "./count";
import { projectStatusOptions } from "@/lib/config/project-status";
import { BadgeStatus } from "@/components/badge-status";
import { formatNumber } from "@/lib/helpers/format-number";

const filteredProjectStatus = Object.fromEntries(
  Object.entries(projectStatusOptions).filter(
    ([status]) => ["DRAFT", "PENDING", "REJECTED", "APPROVED"].includes(status),
  ),
);

export default function SectionCounts({ project }) {
  const targetAmount = BigInt(project?.targetAmount ?? 0);
  const fundedAmount = BigInt(project?.fundedAmount ?? 0);

  const progress =
    targetAmount > 0n ? Math.min(100, Math.max(0, Number((fundedAmount * 10000n) / targetAmount) / 100)) : 0;

  return (
    <div className="d-flex flex-column bg-card-color radius-all-normal shadow-light gap-4 p-5">
      <div className="d-flex align-items-center flex-sm-column gap-5">
        <h2 className="title-text-color txt-size-mid-title font-weight-semi-bold">{project.title}</h2>

        <BadgeStatus options={filteredProjectStatus} status={project.status} />
      </div>

      <div className="d-grid grid-3 grid-lg-2 grid-md-1 w-100 gap-4">
        <Count
          title="مبلغ هدف"
          subtitle={`${formatNumber(targetAmount)} تومان`}
          icon={<IconStack2 />}
          iconBoxColor="bg-danger-light-color danger-regular-color"
        />

        <Count
          title="سرمایه جذب شده"
          subtitle={`${formatNumber(fundedAmount)} تومان`}
          icon={<IconChartHistogram />}
          iconBoxColor="bg-warning-light-color warning-regular-color"
        />

        <Count
          title="درصد پیشرفت"
          subtitle={`${progress}٪ پیشرفت`}
          icon={<IconCoins />}
          iconBoxColor="bg-success-light-color success-regular-color"
        />
      </div>
    </div>
  );
}
