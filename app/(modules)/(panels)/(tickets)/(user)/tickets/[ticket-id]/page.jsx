import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import TicketMessage from "./components//ticket-massage";
import TicketInfo from "./components/ticket-info";

export default async function DetailsTickets({ params }) {
  const { "ticket-id": ticketId } = await params;

  return (
    <>
      <PageHeader title="جزئیات تیکت" className="mb-4" />

      <div className="d-flex flex-lg-column gap-4">
        <TicketInfo ticketId={ticketId} />
        <TicketMessage ticketId={ticketId} />
      </div>
    </>
  );
}
