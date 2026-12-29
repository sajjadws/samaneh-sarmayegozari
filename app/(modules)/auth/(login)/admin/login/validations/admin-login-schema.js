import { z } from "zod";
import { passwordField, usernameField } from "@/lib/zod-config";

export const adminLoginSchema = z.object({
  username: usernameField,
  password: passwordField,
});
