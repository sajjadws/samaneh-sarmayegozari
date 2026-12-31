import { z } from "zod";
import { verifyCode } from "@/lib/zod-config";

export const verificationSchema = z.object({
  code: verifyCode,
});
