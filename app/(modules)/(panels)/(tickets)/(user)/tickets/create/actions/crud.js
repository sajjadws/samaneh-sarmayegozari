"use server";

import { prismadb } from "@/prisma/prismadb";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";

export const createItem = async (data, userId) => {
  try {
    const ticket = await prismadb.ticket.create({
      data: {
        title: data.title,
        userId: userId,

        ticketMessages: {
          create: {
            content: data.description,
            type: "question",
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
    console.error("Create Ticket Error:", error);

    return {
      success: false,
      message: "خطا در ایجاد تیکت",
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
        message: "ابتدا وارد حساب کاربری شوید",
      };
    }

    const result = await createItem(data, session.user.id);

    return result;
  } catch (error) {
    console.error("Handle Create Ticket Error:", error);

    return {
      success: false,
      message: "خطا در ثبت تیکت",
    };
  }
};
