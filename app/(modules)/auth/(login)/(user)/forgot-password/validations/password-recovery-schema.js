import { z } from "zod";

export const PasswordRecoverySchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .min(1, "وارد کردن شماره موبایل الزامی است")
    .regex(/^(09|۰۹)[0-9۰-۹]{9}$/, "شماره موبایل باید ۱۱ رقم باشد و با 09 شروع شود"),
});
