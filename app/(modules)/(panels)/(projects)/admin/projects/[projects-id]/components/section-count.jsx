import { IconChartHistogram, IconCoins, IconStack2, IconWallet } from "@tabler/icons-react";
import Count from "./count";
import { Badge } from "@/miz/themes/react";

export default function SectionCounts() {
  return (
    <div className="d-flex flex-column bg-card-color radius-all-normal shadow-light gap-4 p-5">
      <div className="d-flex align-items-center flex-sm-column gap-5">
        <h2 className="title-text-color txt-size-mid-title font-weight-semi-bold">توسعه نیروگاه خورشیدی</h2>
        <Badge variant="success">تایید شده</Badge>
      </div>

      <div className="d-grid grid-3 grid-lg-2 grid-md-1 w-100 gap-4">
        <Count
          title={"مبلغ هدف"}
          subtitle={`${5000000000}  تومان`}
          icon={<IconStack2 />}
          iconBoxColor={"bg-danger-light-color danger-regular-color"}
        />
        <Count
          title={"سرمایه جذب شده"}
          subtitle={`${0} تومان`}
          icon={<IconChartHistogram />}
          iconBoxColor={"bg-warning-light-color warning-regular-color"}
        />
        <Count
          title={"درصد پیشرفت"}
          subtitle={"60 % پیشرفت"}
          icon={<IconCoins />}
          iconBoxColor={"bg-success-light-color success-regular-color"}
        />
      </div>
    </div>
  );
}
