"use server";

import { prismadb } from "@/prisma/prismadb";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";

export const getAllData = async (options = {}) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return {
      ok: false,
      status: 401,
      message: "لطفاً ابتدا وارد حساب کاربری شوید.",
    };
  }

  const searchString = options.q || "";
  const page = options.page || 1;
  const perPage = options.perPage || 10;

  const skip = (page - 1) * perPage;
  const take = perPage;

  const role = session.user.rolePerm;

  if (role !== "USER" && role !== "ADMIN") {
    return {
      ok: false,
      status: 403,
      data: null,
      message: "شما مجوز مشاهده این تیکت را ندارید.",
    };
  }

  const where = {
    ...(role === "USER" && {
      userId: session.user.id,
    }),

    title: {
      contains: searchString,
    },
  };

  const total = await prismadb.ticket.count({
    where,
  });

  const data = await prismadb.ticket.findMany({
    where,
    include: {
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    skip,
    take,
  });

  return {
    ok: true,
    status: 200,
    data: {
      data,
      total,
      page,
      perPage,
    },
    message: "داده‌ها با موفقیت دریافت شدند.",
  };
};

export const getDataById = async (id) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return {
      ok: false,
      status: 401,
      data: null,
      message: "لطفاً ابتدا وارد حساب کاربری شوید.",
    };
  }

  const role = session.user.rolePerm;

  if (role !== "USER" && role !== "ADMIN") {
    return {
      ok: false,
      status: 403,
      data: null,
      message: "شما مجوز مشاهده این تیکت را ندارید.",
    };
  }

  const data = await prismadb.ticket.findFirst({
    where: {
      id,
      ...(role === "USER" && {
        userId: session.user.id,
      }),
    },

    include: {
      ticketMessages: {
        orderBy: {
          createdAt: "asc",
        },
      },

      user: true,
    },
  });

  if (!data) {
    return {
      ok: false,
      status: 404,
      data: null,
      message: "تیکت موردنظر پیدا نشد.",
    };
  }

  return {
    ok: true,
    status: 200,
    data,
    message: "اطلاعات تیکت دریافت شد.",
  };
};
