import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import TicketTitle from "./components/ticket-title";
import TicketMessage from "./components//ticket-massage";
import TicketInfo from "./components/ticket-info";
import { getDataById } from "./actions/crud";

export default async function DetailsTickets({ params }) {
  const { "ticket-id": ticketId } = await params;

  const result = await getDataById(ticketId);

  if (!result.ok || !result.data) {
    return <div>اطلاعات تیکت دریافت نشد.</div>;
  }

  const data = result.data;

  return (
    <>
      <PageHeader title="جزئیات تیکت" description="مشاهده پیام ها و مدیریت درخواست کاربران" className="mb-8" />
      <div className="d-flex flex-column gap-4">
        <TicketTitle data={data} />
        <div className="d-flex flex-lg-column-reverse gap-4">
          <TicketMessage ticketId={ticketId} />
          <TicketInfo data={data} />
        </div>
      </div>
    </>
  );
}
