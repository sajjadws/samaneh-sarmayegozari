import { z } from "zod";

export const loginSchema = z.object({
  userName: z
    .string()
    .min(1, "وارد کردن نام کاربری الزامی است."),

  passWord: z
    .string()
    .min(1, "وارد کردن رمز عبور الزامی است.")
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),
});