import { Message, MessageContent, MessageHeader, MessageFooter } from "@/miz/themes/react/message/message";

export default function SendMessage({ data, userName }) {
  console.log(data);
  return (
    <Message className="send-massage radius-tl-large radius-tr-large radius-bl-large w-fit-content p-5">
      <MessageContent className="d-flex flex-column w-100 gap-2">
        <MessageHeader className="txt-size-normal title-text-color font-weight-medium"> کاربر</MessageHeader>

        <p className="text-color txt-size-subtitle">{data.content}</p>

        <MessageFooter className="txt-size-small secondary-text-color">4 روز پیش</MessageFooter>
      </MessageContent>
    </Message>
  );
}
