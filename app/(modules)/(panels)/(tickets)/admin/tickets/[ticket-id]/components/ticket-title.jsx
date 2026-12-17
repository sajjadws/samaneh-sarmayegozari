import { Badge } from "@/miz/themes/react/badge/badge";
import { IconCircleDot } from "@tabler/icons-react";

export default function TicketTitle() {
  return (
    <div className="bg-card-color radius-all-small shadow-light d-flex justify-content-space-between align-items-center flex-md-column gap-md-6 p-5">
      <div>
        <h2 className="title-text-color txt-size-mid-title font-weight-bold">مشکل در عملیات واریز وجه</h2>
        <span className="txt-size-normal secondary-text-color">شناسه تیکت: TK-001</span>
      </div>
      <Badge className="radius-all-full bg-warning-regular-color" variant="secondary">
        <IconCircleDot />
        درحال بررسی
      </Badge>
    </div>
  );
}
