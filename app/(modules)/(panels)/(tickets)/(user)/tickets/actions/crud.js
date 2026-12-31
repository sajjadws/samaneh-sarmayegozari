"use server";

import { prismadb } from "@/prisma/prismadb";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { createLog } from "@/lib/actions-helpers/create-log/create-log";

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

  const where = {
    userId: session.user.id,

    title: {
      contains: searchString,
    },
  };

  const total = await prismadb.ticket.count({
    where,
  });

  const data = await prismadb.ticket.findMany({
    where,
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

  const data = await prismadb.ticket.findFirst({
    where: {
      id,
      userId: session.user.id,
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

export const closeTicket = async (ticketId) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return {
        ok: false,
        message: "لطفاً ابتدا وارد حساب کاربری شوید.",
      };
    }

    const role = session.user.rolePerm;

    if (role !== "USER" && role !== "ADMIN") {
      return {
        ok: false,
        message: "شما مجوز بستن تیکت را ندارید.",
      };
    }

    const ticket = await prismadb.ticket.findUnique({
      where: {
        id: ticketId,
      },
    });

    if (!ticket) {
      return {
        ok: false,
        message: "تیکت موردنظر پیدا نشد.",
      };
    }

    if (role === "USER" && ticket.userId !== session.user.id) {
      return {
        ok: false,
        message: "شما اجازه بستن این تیکت را ندارید.",
      };
    }

    if (ticket.status === "CLOSED") {
      return {
        ok: false,
        message: "این تیکت قبلاً بسته شده است.",
      };
    }

    const updatedTicket = await prismadb.ticket.update({
      where: {
        id: ticket.id,
      },
      data: {
        status: "CLOSED",
      },
    });

    try {
      const logResult = await createLog({
        userId: session.user.id,
        type: "update",
        description: `وضعیت تیکت «${ticket.title}» به «بسته شده» تغییر کرد.`,
      });

      console.log("Close Ticket Log Result:", logResult);

      if (!logResult?.ok) {
        console.error("Log was not saved:", logResult?.message);
      }
    } catch (logError) {
      console.error("Close Ticket Log Error:", logError);
    }

    return {
      ok: true,
      data: updatedTicket,
      message: "تیکت با موفقیت بسته شد.",
    };
  } catch (error) {
    console.error("Close Ticket Error:", error);

    return {
      ok: false,
      message: "بستن تیکت با خطا مواجه شد.",
    };
  }
};
