import { Message, MessageContent, MessageHeader, MessageFooter } from "@/miz/themes/react/message/message";

export default function SendMessage() {
  return (
    <Message className="bg-information-light-color radius-tl-large radius-tr-large radius-bl-large w-fit-content align-self-start p-5">
      <MessageContent className="d-flex flex-column w-100 gap-2">
        <MessageHeader className="txt-size-normal title-text-color font-weight-medium">مدیر سیستم</MessageHeader>

        <p className="text-color txt-size-subtitle txt-align-justify">
          ورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است
        </p>

        <MessageFooter className="txt-size-small secondary-text-color">4 روز پیش</MessageFooter>
      </MessageContent>
    </Message>
  );
}
