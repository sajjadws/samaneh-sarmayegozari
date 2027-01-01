import { Message, MessageContent, MessageHeader, MessageFooter } from "@/miz/themes/react/message/message";

export default function ReceiveMessage({ data, user }) {
  const getRelativeTime = (date) => {
    const now = new Date();
    const messageDate = new Date(date);

    const diff = now.getTime() - messageDate.getTime();
    const seconds = Math.floor(diff / 1000);

    const units = [
      { name: "year", seconds: 31536000 },
      { name: "month", seconds: 2592000 },
      { name: "day", seconds: 86400 },
      { name: "hour", seconds: 3600 },
      { name: "minute", seconds: 60 },
      { name: "second", seconds: 1 },
    ];

    const formatter = new Intl.RelativeTimeFormat("fa-IR", {
      numeric: "always",
    });

    for (const unit of units) {
      if (seconds >= unit.seconds) {
        const value = Math.floor(seconds / unit.seconds);

        return formatter.format(-value, unit.name);
      }
    }

    return "لحظاتی پیش";
  };

  return (
    <Message className="receive-massage radius-tl-large radius-tr-large radius-br-large w-fit-content bg-warning-light-color align-self-end p-5">
      <MessageContent className="d-flex flex-column w-100 gap-2">
        <MessageHeader className="txt-size-normal title-text-color font-weight-medium">
          {user.name} {user.family}
        </MessageHeader>

        <p className="text-color txt-size-subtitle txt-align-justify">{data.content}</p>

        <MessageFooter className="txt-size-small secondary-text-color">{getRelativeTime(data.createdAt)}</MessageFooter>
      </MessageContent>
    </Message>
  );
}
