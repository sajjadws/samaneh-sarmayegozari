import { z } from "zod";
import { passwordField } from "@/lib/zod-config";

const isValidNationalCode = (code) => {
  if (!/^\d{10}$/.test(code)) return false;

  if (/^(\d)\1{9}$/.test(code)) return false;

  const check = Number(code[9]);

  const sum = code
    .slice(0, 9)
    .split("")
    .reduce((total, digit, index) => {
      return total + Number(digit) * (10 - index);
    }, 0);

  const remainder = sum % 11;

  return remainder < 2 ? check === remainder : check === 11 - remainder;
};

export const CompleteInfoSchema = z.object({
  firstName: z.string().trim().min(2, "نام باید حداقل ۲ کاراکتر باشد").max(50, "نام نباید بیشتر از ۵۰ کاراکتر باشد"),

  lastName: z
    .string()
    .trim()
    .min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام خانوادگی نباید بیشتر از ۵۰ کاراکتر باشد"),

  nationalCode: z
    .string()
    .trim()

    .refine((value) => /^\d{10}$/.test(value), {
      message: "کد ملی باید دقیقاً ۱۰ رقم باشد",
    })
    .refine(isValidNationalCode, {
      message: "کد ملی معتبر نیست",
    }),

  password: passwordField,
});
