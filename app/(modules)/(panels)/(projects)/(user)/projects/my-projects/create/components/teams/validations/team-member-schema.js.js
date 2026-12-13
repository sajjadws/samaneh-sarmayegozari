import { z } from "zod";

export const TeamMemberSchema = z.object({
  userId: z.string().min(1, "انتخاب نام و نام خانوادگی الزامی است."),

  position: z.string().trim().min(2, "سمت باید حداقل ۲ کاراکتر باشد.").max(100, "سمت نباید بیشتر از ۱۰۰ کاراکتر باشد."),

  expertise: z
    .string()
    .trim()
    .min(2, "تخصص باید حداقل ۲ کاراکتر باشد.")
    .max(100, "تخصص نباید بیشتر از ۱۰۰ کاراکتر باشد."),

  description: z
    .string()
    .trim()
    .min(10, "شرح مسئولیت باید حداقل ۱۰ کاراکتر باشد.")
    .max(500, "شرح مسئولیت نباید بیشتر از ۵۰۰ کاراکتر باشد."),
});
