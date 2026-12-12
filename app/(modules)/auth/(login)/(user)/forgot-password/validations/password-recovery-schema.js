import { z } from "zod";

export const PasswordRecoverySchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .min(1, "وارد کردن شماره موبایل الزامی است")
    .regex(/^09[0-9]{9}$/, "شماره موبایل باید فقط شامل ۱۱ رقم انگلیسی و با 09 شروع شود"),
});
