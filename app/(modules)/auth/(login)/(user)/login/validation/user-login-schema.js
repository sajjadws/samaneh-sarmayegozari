import { z } from "zod";

export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "شماره موبایل را وارد کنید")
    .regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),

  passWord: z.string().min(1, "وارد کردن رمز عبور الزامی است.").min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),
});
