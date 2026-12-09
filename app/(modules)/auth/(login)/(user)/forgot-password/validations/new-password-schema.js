import { z } from "zod";

export const NewPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, "وارد کردن رمز عبور الزامی است")
      .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
      .max(64, "رمز عبور نباید بیشتر از ۶۴ کاراکتر باشد"),

    confirmPassword: z.string().min(1, "تکرار رمز عبور الزامی است"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمز عبور و تکرار آن یکسان نیستند",
    path: ["confirmPassword"],
  });
