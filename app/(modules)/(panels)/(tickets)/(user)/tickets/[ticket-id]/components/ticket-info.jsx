import { Card, CardTitle } from "@/miz/themes/react/card/card";
import { getDataById } from "../../actions/crud";
import CloseTicket from "./close-ticket";
import TicketStatusBadge from "../../components/ticket-status";

export default async function TicketInfo({ ticketId }) {
  const { data, ...otherData } = await getDataById(ticketId);

  return (
    <Card className="font-weight-bold d-flex flex-column shadow-light h-fit-content w-lg-100 radius-all-small w-25 gap-4 border-none p-5">
      <div className="bw-1 border-color bb-style-solid p-0 pb-2">
        <CardTitle className="primary-color txt-size-title font-weight-bold">{data.title}</CardTitle>
        <TicketStatusBadge status={data.status} />
      </div>

      <div className="d-flex flex-column gap-4 p-0">
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">شناسه تیکت:</span>
          <span className="text-color txt-size-normal font-weight-medium">{data.id}</span>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">زمان درخواست:</span>
          <span className="text-color txt-size-normal font-weight-medium">
            {data.createdAt.toLocaleDateString("fa-IR")}
          </span>
        </div>
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular"> وضعیت:</span>
          <CloseTicket ticketId={data.id} status={data.status} />
        </div>
      </div>
    </Card>
  );
}
