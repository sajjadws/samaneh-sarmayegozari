import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import TicketTitle from "./components/ticket-title";
import TicketMessage from "./components//ticket-massage";
import TicketInfo from "./components/ticket-info";

export default function DetailsTickets() {
  return (
    <>
      <PageHeader title="جزئیات تیکت" description="مشاهده پیام ها و مدیریت درخواست کاربران" className="mb-4" />
      <div className="d-flex flex-column gap-4">
        <TicketTitle />
        <div className="d-flex flex-lg-column-reverse gap-4">
          <TicketMessage />
          <TicketInfo />
        </div>
      </div>
    </>
  );
}
