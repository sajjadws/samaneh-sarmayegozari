import { Separator } from "@/miz/themes/react/separator/separator";
import SendMessage from "./send-massage";
import ReceiveMessage from "./receive-massage";
import TicketReplay from "./ticket-replay";
import { getDataById } from "../../actions/crud";

export default async function TicketMessage({ ticketId }) {
  const { data, ...otherData } = await getDataById(ticketId);
  const messages = [...data.ticketMessages].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  const currentUserId = "cmy4y4zfj00092a6kwrihznzh";

  return (
    <div className="chat-box bg-card-color radius-all-small shadow-light d-flex flex-column w-lg-100 w-75 gap-6 p-5">
      <div className="d-flex flex-column gap-1">
        <h2 className="title-text-color txt-size-title font-weight-bold">گفت‌وگو </h2>
        <Separator />
      </div>
      <div className="d-flex flex-column gap-6 overflow-y-scroll">
        {messages.map((message) => {
          const isSender = message.userId === currentUserId;

          return isSender ? (
            <SendMessage key={message.id} data={message} />
          ) : (
            <ReceiveMessage key={message.id} data={message} />
          );
        })}
      </div>
      <TicketReplay />
    </div>
  );
}
