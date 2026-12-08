import { z } from "zod";

export const PasswordRecoverySchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "شماره موبایل را وارد کنید")
    .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
});
