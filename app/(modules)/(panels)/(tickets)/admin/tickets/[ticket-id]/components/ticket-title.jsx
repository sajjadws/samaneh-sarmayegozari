import { Badge } from "@/miz/themes/react/badge/badge";
import { IconCircleDot } from "@tabler/icons-react";
import TicketStatusBadge from "../../../../(user)/tickets/components/ticket-status";

export default function TicketTitle({ data }) {
  return (
    <div className="bg-card-color radius-all-small shadow-light d-flex justify-content-space-between align-items-center align-items-md-start flex-md-column gap-md-6 primary-border-right p-5">
      <div className="">
        <h2 className="title-text-color txt-size-title font-weight-bold">{data.title}</h2>
        {/* <span className="txt-size-normal secondary-text-color">شناسه تیکت: TK-001</span> */}
      </div>
      <TicketStatusBadge status={data.status} />
    </div>
  );
}
