import { z } from "zod";

const toEnglishDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));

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

// export const mainInfoSchema = z
//   .object({
//     title: z
//       .string()
//       .trim()
//       .min(3, "عنوان طرح باید حداقل ۳ کاراکتر باشد.")
//       .max(50, "عنوان طرح نباید بیشتر از ۵۰ کاراکتر باشد."),

//     description: z
//       .string()
//       .trim()
//       .min(10, "توضیحات طرح باید حداقل ۱۰ کاراکتر باشد.")
//       .max(255, "توضیحات نباید بیشتر از ۲۵۵ کاراکتر باشد."),

//     // duration: z
//     //   .string()
//     //   .trim()
//     //   .min(1, "مدت زمان اجرای طرح را وارد کنید.")
//     //   .regex(/^\d+$/, "مدت زمان باید عدد باشد.")
//     //   .refine((value) => Number(value) >= 1 && Number(value) <= 600, "مدت زمان باید بین ۱ تا ۶۰۰ ماه باشد."),
//     startDate: z
//       .string()
//       .min(1, "تاریخ شروع را انتخاب کنید.")
//       .refine((value) => normalizeDate(value) !== null, "تاریخ شروع معتبر نیست."),

//     endDate: z
//       .string()
//       .min(1, "تاریخ پایان را انتخاب کنید.")
//       .refine((value) => normalizeDate(value) !== null, "تاریخ پایان معتبر نیست."),
//   })
//   .superRefine((data, ctx) => {
//     const start = normalizeDate(data.startDate);
//     const end = normalizeDate(data.endDate);

//     if (start && end && end <= start) {
//       ctx.addIssue({
//         code: "custom",
//         message: "تاریخ پایان باید بعد از تاریخ شروع باشد.",
//         path: ["endDate"],
//       });
//     }
//   });



export const mainInfoSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "عنوان طرح باید حداقل ۳ کاراکتر باشد.")
      .max(50, "عنوان طرح نباید بیشتر از ۵۰ کاراکتر باشد."),

    description: z
      .string()
      .trim()
      .min(10, "توضیحات طرح باید حداقل ۱۰ کاراکتر باشد.")
      .max(255, "توضیحات نباید بیشتر از ۲۵۵ کاراکتر باشد."),

    activityArea: z
      .string()
      .trim()
      .min(1, "حوزه فعالیت را وارد کنید."),

    productOrService: z
      .string()
      .trim()
      .min(1, "محصول یا خدمت را وارد کنید."),

    technicalDescription: z
      .string()
      .trim()
      .min(10, "شرح فنی باید حداقل ۱۰ کاراکتر باشد."),

    implementationLocation: z
      .string()
      .trim()
      .min(1, "محل اجرای طرح را وارد کنید."),

    implementationMethod: z
      .string()
      .trim()
      .min(1, "روش اجرای طرح را وارد کنید."),

    startDate: z
      .string()
      .min(1, "تاریخ شروع را انتخاب کنید.")
      .refine(
        (value) => normalizeDate(value) !== null,
        "تاریخ شروع معتبر نیست."
      ),

    endDate: z
      .string()
      .min(1, "تاریخ پایان را انتخاب کنید.")
      .refine(
        (value) => normalizeDate(value) !== null,
        "تاریخ پایان معتبر نیست."
      ),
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