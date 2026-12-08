import { z } from "zod";

export const NewPasswordSchema = z.object({
  password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد").max(64, "رمز عبور نباید بیشتر از ۶۴ کاراکتر باشد"),
  newpassword: z
    .string()
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
    .max(64, "رمز عبور نباید بیشتر از ۶۴ کاراکتر باشد"),
});
