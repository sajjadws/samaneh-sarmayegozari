// import { z } from "zod";

// export const phaseSchema = z
//   .object({
//     title: z
//       .string()
//       .trim()
//       .min(3, "عنوان فاز حداقل باید ۳ کاراکتر باشد.")
//       .max(100, "عنوان فاز حداکثر ۱۰۰ کاراکتر باشد."),

//     description: z.string().trim().min(10, "توضیحات فاز حداقل باید ۱۰ کاراکتر باشد."),

//     startDate: z.string().min(1, "تاریخ شروع را انتخاب کنید."),

//     endDate: z.string().min(1, "تاریخ پایان را انتخاب کنید."),

//     targetAmount: z.string().min(1, "مبلغ هدف را وارد کنید."),

//     expectedRevenue: z.string().min(1, "درآمد پیش‌بینی شده را وارد کنید."),

//     expectedProfit: z.string().min(1, "سود پیش‌بینی شده را وارد کنید."),
//   })
//   .superRefine((data, ctx) => {
//     const start = normalizeDate(data.startDate);
//     const end = normalizeDate(data.endDate);

//     if (start === null || end === null) {
//       ctx.addIssue({
//         code: "custom",
//         message: "فرمت تاریخ معتبر نیست.",
//         path: ["startDate"],
//       });

//       return;
//     }

//     if (end <= start) {
//       ctx.addIssue({
//         code: "custom",
//         message: "تاریخ پایان باید بعد از تاریخ شروع باشد.",
//         path: ["endDate"],
//       });
//     }
//   });

import { z } from "zod";

// تبدیل اعداد فارسی و عربی به انگلیسی
const toEnglishDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));

// بررسی فرمت و معتبر بودن تاریخ شمسی
const normalizeDate = (value) => {
  if (!value) return null;

  const date = toEnglishDigits(value).replace(/-/g, "/");
  const match = date.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);

  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (year < 1 || month < 1 || month > 12 || day < 1) {
    return null;
  }

  const maxDay = month <= 6 ? 31 : month <= 11 ? 30 : 30;

  if (day > maxDay) return null;

  return `${year}${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}`;
};

// اعتبارسنجی مبلغ
const amountSchema = z
  .string()
  .trim()
  .min(1, "این فیلد الزامی است.")
  .refine((value) => /^\d+(\.\d+)?$/.test(value) && Number(value) > 0, "مبلغ باید عددی بزرگ‌تر از صفر باشد.");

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

    startDate: z
      .string()
      .min(1, "تاریخ شروع را انتخاب کنید.")
      .refine((value) => normalizeDate(value) !== null, "تاریخ شروع معتبر نیست."),

    endDate: z
      .string()
      .min(1, "تاریخ پایان را انتخاب کنید.")
      .refine((value) => normalizeDate(value) !== null, "تاریخ پایان معتبر نیست."),

    targetAmount: amountSchema,

    expectedRevenue: amountSchema,

    expectedProfit: amountSchema,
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
