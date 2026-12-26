import { Message, MessageContent, MessageHeader, MessageFooter } from "@/miz/themes/react/message/message";

export default function ReceiveMessage() {
  return (
    <Message className="receive-massage radius-tl-large radius-tr-large radius-br-large w-fit-content bg-warning-light-color p-5">
      <MessageContent className="d-flex flex-column w-100 gap-2">
        <MessageHeader className="txt-size-normal title-text-color font-weight-medium">کاربر</MessageHeader>

        <p className="text-color txt-size-subtitle">
          و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است. ورم
          ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است
        </p>

        <MessageFooter className="txt-size-small secondary-text-color">2 روز پیش</MessageFooter>
      </MessageContent>
    </Message>
  );
}
