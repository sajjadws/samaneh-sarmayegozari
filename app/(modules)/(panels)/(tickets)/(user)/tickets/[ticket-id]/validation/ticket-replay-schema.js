import { z } from "zod";

export const TicketReplySchema = z.object({
  text: z.string().trim().min(1, "متن پاسخ نمی‌تواند خالی باشد").max(2000, "متن پاسخ نباید بیشتر از ۲۰۰۰ کاراکتر باشد"),
});
