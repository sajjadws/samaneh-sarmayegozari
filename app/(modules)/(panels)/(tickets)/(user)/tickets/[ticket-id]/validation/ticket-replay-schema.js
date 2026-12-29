import { z } from "zod";

export const TicketReplySchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "متن پاسخ نمی‌تواند خالی باشد")
    .max(2000, "متن پاسخ نباید بیشتر از ۲۰۰۰ کاراکتر باشد"),
});
