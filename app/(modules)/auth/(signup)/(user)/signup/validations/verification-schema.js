import { z } from "zod";

export const VerificationSchema = z.object({
  code: z
    .string()
    .min(1, "وارد کردن کد تأیید الزامی است")
    .length(6, "کد تأیید باید ۶ رقم باشد")
    .regex(/^[0-9]+$/, "کد تأیید باید فقط شامل اعداد باشد"),
});
