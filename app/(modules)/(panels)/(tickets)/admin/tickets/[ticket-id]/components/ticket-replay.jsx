"use client";

import { Button } from "@/miz/themes/react/button/button";
import { IconSend } from "@tabler/icons-react";
import { Textarea } from "@/miz/themes/react";

export default function TicketReplay() {
  return (
    <form className="wrapper-feild radius-all-normal shadow-light d-flex align-items-center bg-fields-color p-2">
      <Textarea
        className="feild-send-massage bg-fields-color h-100 w-100 border-none"
        placeholder={"نوشتن پاسخ..."}
        rows={1}
        maxLength={2000}
      />
      <Button type="submit" className="radius-all-normal bg-success-light-color" size="icon-xs" variant="sendMassage">
        <IconSend size={18} />
      </Button>
    </form>
  );
}
