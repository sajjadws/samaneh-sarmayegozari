import { iranPhoneField } from "@/lib/zod-config";
import { z } from "zod";

export const signupSchema = z.object({
  phoneNumber: iranPhoneField,
});
