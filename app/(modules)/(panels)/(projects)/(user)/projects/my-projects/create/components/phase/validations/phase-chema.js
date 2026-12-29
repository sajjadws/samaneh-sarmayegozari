import { z } from "zod";
import { jalaaliMonthLength, toJalaali } from "jalaali-js";

const INT_MAX = 2147483647;
const INT_MIN = -2147483648;

const toEnglishDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));

// تبدیل Date به تاریخ شمسی
const dateToJalaliString = (value) => {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
    return "";
  }

  const { jy, jm, jd } = toJalaali(value.getUTCFullYear(), value.getUTCMonth() + 1, value.getUTCDate());

  return `${jy}/${String(jm).padStart(2, "0")}/${String(jd).padStart(2, "0")}`;
};

// تبدیل ورودی تاریخ به رشته
const datePreprocess = (value) => {
  if (value instanceof Date) {
    return dateToJalaliString(value);
  }

  if (typeof value === "string") {
    return value.trim();
  }

  return "";
};

// اعتبارسنجی تاریخ شمسی
const normalizeDate = (value) => {
  if (!value || typeof value !== "string") return null;

  const date = toEnglishDigits(value).replace(/-/g, "/");
  const match = date.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);

  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (year < 1 || month < 1 || month > 12 || day < 1) {
    return null;
  }

  if (day > jalaaliMonthLength(year, month)) {
    return null;
  }

  return `${year}${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}`;
};

const amountPreprocess = (value) => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "";
  }

  if (typeof value === "string") {
    return toEnglishDigits(value.trim());
  }

  return "";
};

// اعتبارسنجی مبلغ با محدوده Int
const amountSchema = z.preprocess(
  amountPreprocess,
  z
    .string()
    .min(1, "وارد کردن مبلغ الزامی است.")
    .regex(/^\d+$/, "مبلغ باید عدد صحیح باشد.")
    .refine((value) => Number.isInteger(Number(value)), "مبلغ باید عدد صحیح باشد.")
    .refine((value) => Number(value) > 0, "مبلغ باید بزرگ‌تر از صفر باشد.")
    .refine((value) => Number(value) <= INT_MAX, `حداکثر مبلغ مجاز ${INT_MAX} است.`),
);

// اعتبارسنجی تاریخ
const dateSchema = (fieldName) =>
  z.preprocess(
    datePreprocess,
    z
      .string()
      .min(1, `${fieldName} را انتخاب کنید.`)
      .refine((value) => normalizeDate(value) !== null, `${fieldName} معتبر نیست.`),
  );

export const phaseSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "عنوان فاز حداقل باید ۳ کاراکتر باشد.")
      .max(100, "عنوان فاز حداکثر باید ۱۰۰ کاراکتر باشد."),

    description: z
      .string()
      .trim()
      .min(10, "توضیحات فاز حداقل باید ۱۰ کاراکتر باشد.")
      .max(500, "توضیحات حداکثر باید ۵۰۰ کاراکتر باشد."),

    startDate: dateSchema("تاریخ شروع"),
    endDate: dateSchema("تاریخ پایان"),

    targetAmount: amountSchema,
    projectedRevenue: amountSchema,
    projectedProfit: amountSchema,
  })
  .superRefine((data, ctx) => {
    const start = normalizeDate(data.startDate);
    const end = normalizeDate(data.endDate);

    if (start && end && end <= start) {
      ctx.addIssue({
        code: "custom",
        message: "تاریخ پایان باید بعد از تاریخ شروع باشد.",
        path: ["endDate"],
      });
    }
  });
