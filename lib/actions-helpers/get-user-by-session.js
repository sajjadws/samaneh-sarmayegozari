"use server";

import { prismadb } from "@/prisma/prismadb";
import { serverSession } from "../auth/server-session";

export const getUserBySession = async () => {
  const session = await serverSession();

  if (!session || !session?.user) {
    return {
      ok: false,
      status: 403,
      message: "لطفا ابتدا وارد شوید.",
    };
  }

  const data = await prismadb.user.findUnique({
    where: { id: session?.user?.id },
    include: {
      role: { include: { permissions: true, users: { select: { credit: true } } } },
      userPermission: { include: { permission: true } },
    },
  });

  if (data.rolePerm !== "ADMIN" && !data.registrationCompleted) {
    return {
      ok: false,
      status: 404,
      message: "لطفا ابتدا در سایت ثبت نام کنید.",
    };
  }

  return {
    ok: true,
    status: 200,
    data,
    message: "اطلاعات کاربر با موفقیت دریافت شد.",
  };
};
