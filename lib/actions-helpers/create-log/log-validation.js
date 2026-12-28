import * as z from "zod";

export const logSchema = z.object({
  userId: z.string(),
  description: z.string().min(10, "توضیحات نباید کمتر از ۱۰ حرف باشد").max(500, "توضیحات نباید بیش از ۵۰۰ حرف باشد"),
  type: z.enum(["update_permission", "create", "update", "delete"]),
});
