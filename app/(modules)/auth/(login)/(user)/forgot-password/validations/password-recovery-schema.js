import { z } from "zod";
import { iranPhoneField } from "@/lib/zod-config";

export const passwordRecoverySchema = z.object({
  phoneNumber: iranPhoneField,
});
