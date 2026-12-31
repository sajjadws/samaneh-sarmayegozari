import { z } from "zod";
import { passwordField, verifyCode } from "@/lib/zod-config";

export const verificationSchema = z
  .object({
    code: verifyCode,
    password: passwordField,
    confirmPassword: passwordField,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمز عبور و تکرار آن یکسان نیستند.",
    path: ["confirmPassword"],
  });
