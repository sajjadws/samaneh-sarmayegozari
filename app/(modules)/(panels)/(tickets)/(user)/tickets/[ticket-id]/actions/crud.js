"use server";

import { headers } from "next/headers";
import { prismadb } from "@/prisma/prismadb";
import { auth } from "@/lib/auth/auth";
import { createLog } from "@/lib/actions-helpers/create-log/create-log";

export const getAllData = async (options = {}) => {
  const searchString = options.q;
  const page = options?.page || 1;
  const perPage = options?.perPage || 10;

  const skip = (page - 1) * perPage;
  const take = perPage;

  const searchFilter = [
    {
      title: {
        contains: searchString,
      },
    },
  ];

  const where = {
    OR: [...searchFilter],
  };

  const total = await prismadb.ticket.count({ where });

  const data = await prismadb.ticket.findMany({
    where,
    // orderBy: {
    //   createdAt: "desc"
    // },
    // select: {
    //   id: true,
    //   description: true,
    //   type: true,
    //   createdAt: true,
    //   user: {
    //     select: {
    //       name: true,
    //     },
    //   },
    // },
    include: {
      user: true,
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
    massage: "داده ها ارسال شدند.",
  };
};

export const createItem = async ({ ticketId, content }) => {
  try {
    if (!ticketId || !content?.trim()) {
      return {
        ok: false,
        message: "متن پیام نمی‌تواند خالی باشد.",
      };
    }

    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return {
        ok: false,
        message: "لطفاً ابتدا وارد حساب کاربری شوید.",
      };
    }

    const ticket = await prismadb.ticket.findUnique({
      where: {
        id: ticketId,
      },
      select: {
        id: true,
        title: true,
        status: true,
        userId: true,
      },
    });

    if (!ticket) {
      return {
        ok: false,
        message: "تیکت موردنظر پیدا نشد.",
      };
    }

    if (ticket.status === "CLOSED") {
      return {
        ok: false,
        message: "این تیکت بسته شده است و امکان ارسال پیام وجود ندارد.",
      };
    }

    const role = session.user.rolePerm;

    const messageType = role === "USER" ? "QUESTION" : role === "ADMIN" ? "RESPONSE" : null;

    console.log("User Role:", role);
    console.log("Message Type:", messageType);

    if (!messageType) {
      return {
        ok: false,
        message: "شما مجوز ارسال پیام ندارید.",
      };
    }

    if (role === "USER" && ticket.userId !== session.user.id) {
      return {
        ok: false,
        message: "شما اجازه ارسال پیام در این تیکت را ندارید.",
      };
    }

    const message = await prismadb.ticketMessage.create({
      data: {
        content: content.trim(),
        type: messageType,
        ticketId: ticket.id,
      },
    });

    const logResult = await createLog({
      userId: session.user.id,
      type: "create",
      description: `پیام جدیدی در تیکت «${ticket.title}» ارسال شد.`,
    });

    console.log("Create Log Result:", logResult);

    return {
      ok: true,
      data: message,
      message: "پیام با موفقیت ارسال شد.",
    };
  } catch (error) {
    console.error("Create Ticket Message Error:", error);

    return {
      ok: false,
      message: "ارسال پیام با خطا مواجه شد.",
    };
  }
};
