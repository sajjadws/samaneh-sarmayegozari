"use client";

import { Message, MessageContent, MessageHeader, MessageFooter } from "@/miz/themes/react/message/message";
import { useUser } from "@/hooks/use-user";

export default function SendMessage({ data, rolePerm }) {
  const { globalUser } = useUser();

  function getRelativeTime(date) {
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
      if (Math.abs(seconds) >= unit.seconds) {
        const value = Math.floor(seconds / unit.seconds);

        return formatter.format(-value, unit.name);
      }
    }

    return "لحظاتی پیش";
  }

  return (
    <Message className="send-massage radius-tl-large radius-tr-large radius-bl-large w-fit-content p-5">
      <MessageContent className="d-flex flex-column w-100 gap-2">
        <MessageHeader className="txt-size-normal title-text-color font-weight-medium">
          {" "}
          {globalUser?.name}
        </MessageHeader>

        <p className="text-color txt-size-subtitle">{data.content}</p>

        <MessageFooter className="txt-size-small secondary-text-color">{getRelativeTime(data.createdAt)}</MessageFooter>
      </MessageContent>
    </Message>
  );
}
