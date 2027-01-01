import { z } from "zod";

export const reportProjectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "عنوان گزارش باید حداقل ۳ کاراکتر باشد.")
    .max(50, "عنوان گزارش نباید بیشتر از ۵۰ کاراکتر باشد."),

  description: z
    .string()
    .trim()
    .min(10, "توضیحات گزارش باید حداقل ۱۰ کاراکتر باشد.")
    .max(255, "توضیحات نباید بیشتر از ۲۵۵ کاراکتر باشد."),
});
