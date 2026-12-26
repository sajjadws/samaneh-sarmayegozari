import { Message, MessageContent, MessageHeader, MessageFooter } from "@/miz/themes/react/message/message";

export default function ReceiveMessage({ data }) {
  return (
    <Message className="receive-massage radius-tl-large radius-tr-large radius-br-large w-fit-content bg-warning-light-color p-5">
      <MessageContent className="d-flex flex-column w-100 gap-2">
        <MessageHeader className="txt-size-normal title-text-color font-weight-medium">{data.user.name}</MessageHeader>

        <p className="text-color txt-size-subtitle">{ data.content }</p>

        <MessageFooter className="txt-size-small secondary-text-color">2 روز پیش</MessageFooter>
      </MessageContent>
    </Message>
  );
}
