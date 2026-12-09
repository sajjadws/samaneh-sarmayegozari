import { z } from "zod";

export const SignupSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "شماره موبایل را وارد کنید")
    .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
});
