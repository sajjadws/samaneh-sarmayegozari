import { IconChartHistogram, IconCoins, IconStack2, IconWallet } from "@tabler/icons-react";
import Count from "./count";

export default function SectionCounts() {
  return (
    <div className="d-grid grid-4 grid-lg-2 grid-md-1 w-100 gap-4">
      <Count
        title={"تعداد طرح‌های سرمایه گذاری شده"}
        subtitle={`${0} طرح`}
        icon={<IconStack2 stroke={1.4} />}
        iconBoxColor={"bg-danger-light-color danger-regular-color"}
      />
      <Count
        title={"مجموع مبلغ سرمایه گذاری شده"}
        subtitle={`${0} تومن`}
        icon={<IconChartHistogram stroke={1.4} />}
        iconBoxColor={"bg-warning-light-color warning-regular-color"}
      />
      <Count
        title={"بازدهی / سودکلی"}
        subtitle={`${0} تومن`}
        icon={<IconCoins stroke={1.4} />}
        iconBoxColor={"bg-success-light-color success-regular-color"}
      />
      <Count
        title={"موجودی کیف پول"}
        subtitle={`${0} تومن`}
        icon={<IconWallet stroke={1.4} />}
        iconBoxColor={"bg-information-light-color information-regular-color"}
      />
    </div>
  );
}
