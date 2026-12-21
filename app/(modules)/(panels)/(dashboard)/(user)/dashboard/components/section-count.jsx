import { IconChartHistogram, IconCoins, IconStack2, IconWallet } from "@tabler/icons-react";
import Count from "./count";

export default function SectionCounts() {
  return (
    <div className="d-grid grid-4 grid-lg-2 grid-md-1 w-100 gap-4">
      <Count
        title={"تعداد طرح‌های سرمایه گذاری شده"}
        subtitle={`${0} طرح`}
        icon={<IconStack2 />}
      />
      <Count
        title={"مجموع مبلغ سرمایه گذاری شده"}
        subtitle={`${0} تومن`}
        icon={<IconChartHistogram />}
      />
      <Count
        title={"بازدهی / سودکلی"}
        subtitle={`${0} تومن`}
        icon={<IconCoins />}
      />
      <Count
        title={"موجودی کیف پول"}
        subtitle={`${0} تومن`}
        icon={<IconWallet />}
      />
    </div>
  );
}
