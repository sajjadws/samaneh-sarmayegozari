import { z } from "zod";
import { usernameRegex, zTrimmed } from "@/lib/zod-config";

export const adminLoginSchema = z.object({
  username: zTrimmed
    .min(4, "نام کاربری حداقل ۴ حرف می‌باشد.")
    .max(20, "نام کاربری حداکثر ۲۰ حرف می‌باشد.")
    .regex(usernameRegex, "نام کاربری فقط میتواند شامل حروف انگلیسی و اعداد باشد."),
  password: zTrimmed.min(8, "رمز عبور حداقل ۸ حرف می‌باشد."),
});
