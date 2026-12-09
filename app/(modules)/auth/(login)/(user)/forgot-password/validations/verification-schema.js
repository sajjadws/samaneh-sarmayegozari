import { z } from "zod";

export const VerificationSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1, "وارد کردن کد تأیید الزامی است")
    .length(6, "کد تأیید باید ۶ رقم باشد")
    .regex(/^[0-9]{6}$/, "کد تأیید باید فقط شامل اعداد باشد"),
});
