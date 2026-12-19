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
    <Card className="font-weight-bold d-flex flex-column shadow-light h-fit-content w-lg-100 radius-all-normal w-25 gap-4 border-none p-5">
      <div className="bw-1 border-color bb-style-solid p-0 pb-2">
        <CardTitle className="primary-color txt-size-mid-title font-weight-bold">اطلاعات تیکت</CardTitle>
      </div>

      <div className="d-flex flex-column gap-4 p-0">
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">نام کاربر:</span>
          <span className="text-color txt-size-normal font-weight-medium">علی رضایی</span>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">زمان درخواست:</span>
          <span className="text-color txt-size-normal font-weight-medium">1405/01/01</span>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">تغییر وضعیت:</span>

          <Select items={items} className="w-50">
            <SelectTrigger className="shadow-light">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>جدید</SelectLabel>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
