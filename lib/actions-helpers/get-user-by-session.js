"use server";

import { prismadb } from "@/prisma/prismadb";
import { serverSession } from "../auth/server-session";

const ADMIN_ROLES = ["ADMIN", "OPERATOR", "SUPERVISOR"];

export const getUserBySession = async () => {
  try {
    const session = await serverSession();

    if (!session?.user?.id) {
      return {
        ok: false,
        status: 403,
        message: "لطفا ابتدا وارد شوید.",
      };
    }

    const data = await prismadb.user.findUnique({
      where: {
        id: session.user.id,
      },
      include: {
        role: {
          include: {
            permissions: {
              include: {
                permission: true,
              },
            },
          },
        },
        userPermission: {
          include: {
            permission: true,
          },
        },
      },
    });

    if (!data) {
      return {
        ok: false,
        status: 404,
        message: "اطلاعات کاربر یافت نشد.",
      };
    }

    const rolePerm = (data.rolePerm || data.role?.perm || "USER").toUpperCase();

    const isAdminRole = ADMIN_ROLES.includes(rolePerm);

    if (!isAdminRole && data.registrationCompleted !== true) {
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
  } catch (error) {
    console.error("Get user by session failed:", error);

    return {
      ok: false,
      status: 500,
      message: "خطایی در دریافت اطلاعات کاربر رخ داده است.",
    };
  }
};
