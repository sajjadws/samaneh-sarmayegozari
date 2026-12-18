import { Badge } from "@/miz/themes/react";
import { Card, CardTitle } from "@/miz/themes/react/card/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/miz/themes/react/select/select";

const items = [
  { label: "بسته شده", value: null },
  { label: "جدید", value: "جدید" },
  { label: "در انتظار تایید", value: "در انتظار تایید" },
];

export default function TicketInfo() {
  return (
    <Card className="font-weight-bold d-flex flex-column shadow-light h-fit-content w-lg-100 radius-all-small w-25 gap-4 border-none p-5">
      <div className="bw-1 border-color bb-style-solid p-0 pb-2">
        <CardTitle className="primary-color txt-size-mid-title font-weight-bold">عنوان تیکت</CardTitle>
      </div>

      <div className="d-flex flex-column gap-4 p-0">
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">شناسه تیکت:</span>
          <span className="text-color txt-size-normal font-weight-medium">TK-001</span>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">زمان درخواست:</span>
          <span className="text-color txt-size-normal font-weight-medium">1405/01/01</span>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular"> وضعیت:</span>
          <Badge variant="warning" size="lg" className="on-primary-color radius-all-full">
            درحال بررسی
          </Badge>
        </div>
      </div>
    </Card>
  );
}
