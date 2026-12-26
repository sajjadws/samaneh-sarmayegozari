import { Badge } from "@/miz/themes/react";
import { Card, CardTitle } from "@/miz/themes/react/card/card";
import { getDataById } from "../../actions/crud";

function ticketStatusBadge(status) {
  switch (status) {
    case "new":
      return <Badge variant="success">جدید</Badge>;
    case "closed":
      return <Badge variant="disabled">بسته شده</Badge>;
    case "under_review":
      return <Badge variant="warning">درحال بررسی</Badge>;
    case "answered":
      return <Badge variant="success">درحال بررسی</Badge>;
  }
}

export default async function TicketInfo({ ticketId }) {
  const { data, ...otherData } = await getDataById(ticketId);

  return (
    <Card className="font-weight-bold d-flex flex-column shadow-light h-fit-content w-lg-100 radius-all-small w-25 gap-4 border-none p-5">
      <div className="bw-1 border-color bb-style-solid p-0 pb-2">
        <CardTitle className="primary-color txt-size-title font-weight-bold">عنوان تیکت</CardTitle>
      </div>

      <div className="d-flex flex-column gap-4 p-0">
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">شناسه تیکت:</span>
          {/* <span className="text-color txt-size-normal font-weight-medium">TK-001</span> */}
          <span className="text-color txt-size-normal font-weight-medium">{data.id}</span>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">زمان درخواست:</span>
          {/* <span className="text-color txt-size-normal font-weight-medium">1405/01/01</span> */}
          <span className="text-color txt-size-normal font-weight-medium">{data.createdAt.toLocaleDateString("fa-IR")}</span>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular"> وضعیت:</span>
          {/* <Badge variant="warning" size="lg" className="on-primary-color radius-all-full">
            درحال بررسی
          </Badge> */}
          {ticketStatusBadge(data.status)}
        </div>
      </div>
    </Card>
  );
}
