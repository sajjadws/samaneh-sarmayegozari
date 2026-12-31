import { z } from "zod";

export const usernameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9]+$/;

export const zTrimmed = z.string().trim();

export const iranPhoneField = zTrimmed
  .transform((v) => (typeof v === "string" ? v.replace(/\s+/g, "") : v))
  .refine((v) => /^09\d{9}$/.test(v), "شماره تماس صحیح نمیباشد.");

export const usernameField = zTrimmed
  .max(20, "نام کاربری حداکثر ۲۰ حرف می‌باشد.")
  .min(4, "نام کاربری حداقل ۴ حرف می‌باشد.")
  .regex(usernameRegex, "نام کاربری فقط میتواند شامل حروف انگلیسی و اعداد باشد.");

export const passwordField = zTrimmed
  .min(8, "رمز عبور حداقل ۸ حرف می‌باشد.")
  .max(64, "رمز عبور نباید بیشتر از ۶۴ کاراکتر باشد");

export const verifyCode = zTrimmed

  .min(1, "وارد کردن کد تأیید الزامی است")
  .length(6, "کد تأیید باید ۶ رقم باشد")
  .regex(/^[0-9]+$/, "کد تأیید باید فقط شامل اعداد باشد");
