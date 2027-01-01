import { Separator } from "@/miz/themes/react/separator/separator";
import SendMessage from "./send-massage";
import ReceiveMessage from "./receive-massage";
import TicketReplay from "./ticket-replay";
import { getDataById } from "../../actions/crud";

export default async function TicketMessage({ ticketId, status }) {
  const result = await getDataById(ticketId);

  if (!result.ok || !result.data) {
    console.log("Ticket not found:", ticketId);
    return (
      <div className="chat-box bg-card-color radius-all-small shadow-light d-flex flex-column w-lg-100 w-75 gap-6 p-5">
        <div className="d-flex flex-column gap-1">
          <h2 className="title-text-color txt-size-title font-weight-bold">گفت‌وگو</h2>
          <Separator />
        </div>

        <div className="d-flex flex-column gap-6 overflow-y-scroll"></div>

        <TicketReplay />
      </div>
    );
  }

  const data = result.data;
  const messages = data.ticketMessages;

  console.log("ticketId:", ticketId);
  console.log("result:", result);

  return (
    <div className="chat-box bg-card-color radius-all-small shadow-light d-flex flex-column w-lg-100 w-75 gap-6 p-5">
      <div className="d-flex flex-column gap-1">
        <h2 className="title-text-color txt-size-title font-weight-bold">گفت‌وگو</h2>
        <Separator />
      </div>

      <div className="d-flex flex-column gap-6 overflow-y-scroll">
        {messages.map((message) =>
          message.type === "QUESTION" ? (
            <SendMessage key={message.id} data={message} />
          ) : (
            <ReceiveMessage key={message.id} data={message} user={data.user} />
          ),
        )}
      </div>

      <TicketReplay ticketId={ticketId} status={data.status} />
    </div>
  );
}
