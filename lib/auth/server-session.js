import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export async function serverSession() {
  return await auth.api.getSession({
    headers: await headers(),
  });
}
