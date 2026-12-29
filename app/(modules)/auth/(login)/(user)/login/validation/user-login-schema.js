import { z } from "zod";
import { iranPhoneField, passwordField } from "@/lib/zod-config";

export const loginSchema = z.object({
  phoneNumber: iranPhoneField,
  password: passwordField,
  rememberMe: z.boolean(),
});
