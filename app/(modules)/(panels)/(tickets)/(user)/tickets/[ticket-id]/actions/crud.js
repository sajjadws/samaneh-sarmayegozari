"use server";

import { prismadb } from "@/prisma/prismadb";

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

    const ticket = await prismadb.ticket.findUnique({
      where: {
        id: ticketId,
      },
      select: {
        id: true,
      },
    });

    if (!ticket) {
      return {
        ok: false,
        message: "تیکت موردنظر پیدا نشد.",
      };
    }

    const message = await prismadb.ticketMessage.create({
      data: {
        content: content.trim(),
        type: "QUESTION",
        ticketId: ticketId,
      },
    });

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
