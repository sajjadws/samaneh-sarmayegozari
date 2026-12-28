"use server";

import { redirect } from "next/navigation";
import { prismadb } from "@/prisma/prismadb";
import { serverSession } from "../auth/server-session";
import { routes } from "../routes/routes";

export const getUserBySession = async () => {
  const session = await serverSession();
  console.log("session", session);

  if (!session || !session?.user) {
    redirect(routes.auth.user.login);
  }

  const data = await prismadb.user.findUnique({
    where: { id: session?.user?.id },
    include: { role: { include: { permissions: true } }, userPermission: true },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "اطلاعات کاربر با موفقیت دریافت شد.",
  };
};
