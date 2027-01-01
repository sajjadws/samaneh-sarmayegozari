"use server";

import { prismadb } from "@/prisma/prismadb";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { createLog } from "@/lib/actions-helpers/create-log/create-log";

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

  if (session.user.rolePerm !== "ADMIN") {
    return {
      ok: false,
      status: 403,
      data: null,
      message: "شما اجازه مشاهده این تیکت را ندارید.",
    };
  }

  const data = await prismadb.ticket.findUnique({
    where: {
      id,
    },

    include: {
      user: true,

      ticketMessages: {
        orderBy: {
          createdAt: "asc",
        },
      },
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
    message: "اطلاعات تیکت با موفقیت دریافت شد.",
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
        message: "امکان ارسال پیام وجود ندارد؛ این تیکت بسته شده است.",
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

    if (role === "ADMIN") {
      try {
        const logResult = await createLog({
          userId: session.user.id,
          type: "create",
          description: `پاسخ جدیدی توسط ادمین در تیکت «${ticket.title}» ارسال شد.`,
        });

        console.log("Admin Log Result:", logResult);

        if (!logResult?.ok) {
          console.error("Admin Log Failed:", logResult?.message);
        }
      } catch (logError) {
        console.error("Admin Log Exception:", logError);
      }
    }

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

export async function updateItem(ticketId, status) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || session.user.rolePerm !== "ADMIN") {
      return {
        ok: false,
        message: "شما اجازه تغییر وضعیت تیکت را ندارید.",
      };
    }

    const validStatuses = ["ONREAD", "READ", "CLOSED"];

    if (!validStatuses.includes(status)) {
      return {
        ok: false,
        message: "وضعیت انتخاب‌شده معتبر نیست.",
      };
    }

    const ticket = await prismadb.ticket.update({
      where: {
        id: ticketId,
      },
      data: {
        status,
      },
    });

    const logResult = await createLog({
      userId: session.user.id,
      type: "update",
      description: `وضعیت تیکت «${ticket.title}» به ${status}توسط ادمین تغییر کرد.`,
    });

    console.log("Admin Status Log Result:", logResult);

    if (!logResult?.ok) {
      console.error("Admin Status Log Failed:", logResult?.message);
    }

    return {
      ok: true,
      data: ticket,
      message: "وضعیت تیکت با موفقیت تغییر کرد.",
    };
  } catch (error) {
    console.error("Update ticket status error:", error);

    return {
      ok: false,
      message: "تغییر وضعیت تیکت انجام نشد.",
    };
  }
}
