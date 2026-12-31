"use server";

import { prismadb } from "@/prisma/prismadb";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { createLog } from "@/lib/actions-helpers/create-log/create-log";

export const createItem = async (data, userId) => {
  try {
    const ticket = await prismadb.ticket.create({
      data: {
        title: data.title,
        userId: userId,

        ticketMessages: {
          create: {
            content: data.content,
            type: "QUESTION",
          },
        },
      },
      include: {
        ticketMessages: true,
      },
    });

    return {
      success: true,
      data: ticket,
      message: "تیکت با موفقیت ثبت شد",
    };
  } catch (error) {
    console.error("CREATE TICKET ERROR:", error);

    return {
      success: false,
      message: error.message,
    };
  }
};

export const handleCreateTicket = async (data) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return {
        success: false,
        message: "ابتدا وارد حساب کاربری شوید.",
      };
    }

    const ticket = await createItem(data, session.user.id);

    const logResult = await createLog({
      userId: session.user.id,
      type: "create",
      description: `تیکت «${ticket.data.title}» ایجاد شد.`,
    });

    if (!logResult.ok) {
      console.error("Ticket created but log failed:", logResult.message);
    }

    return {
      success: true,
      data: ticket,
      message: "تیکت با موفقیت ثبت شد.",
    };
  } catch (error) {
    console.error("CREATE TICKET ERROR:", error);

    return {
      success: false,
      message: "خطا در ثبت تیکت.",
    };
  }
};
