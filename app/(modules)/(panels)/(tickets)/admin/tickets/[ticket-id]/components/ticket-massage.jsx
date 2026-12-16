import { Separator } from "@/miz/themes/react/separator/separator";
import SendMessage from "./send-massage";
import ReceiveMessage from "./receive-massage";
import TicketReplay from "./ticket-replay";
import "@/sass/pages/_ticket-massage.scss";

export default function TicketMessage() {
  return (
    <div className="bg-card-color radius-all-small shadow-light d-flex flex-column w-lg-100 h-100 w-75 gap-6 p-5">
      <div className="d-flex flex-column gap-1">
        <h2 className="title-text-color txt-size-mid-title font-weight-bold">گفت‌وگو و پاسخ</h2>
        <Separator />
      </div>
      <div className="d-flex flex-column h-25vh w-100 gap-6 overflow-y-scroll">
        <SendMessage />
        <ReceiveMessage />
      </div>
      <TicketReplay />
    </div>
  );
}
