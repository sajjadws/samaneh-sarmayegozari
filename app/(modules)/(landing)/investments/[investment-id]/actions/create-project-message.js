"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { prismadb } from "@/prisma/prismadb";

const MAX_REPLY_DEPTH = 2;

export const createProjectMessage = async ({
  projectId,
  parentId = null,
  content,
}) => {
  try {
    if (!projectId || !content?.trim()) {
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
        message: "برای ارسال پیام ابتدا وارد حساب کاربری شوید.",
      };
    }

    const project = await prismadb.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });

    if (!project) {
      return {
        ok: false,
        message: "پروژه موردنظر پیدا نشد.",
      };
    }

    let parent = null;

    if (parentId) {
      parent = await prismadb.projectMessage.findFirst({
        where: {
          id: parentId,
          projectId: project.id,
        },
        select: {
          id: true,
          parentId: true,
          parent: {
            select: {
              id: true,
              parentId: true,
            },
          },
        },
      });

      if (!parent) {
        return {
          ok: false,
          message: "پیام موردنظر برای پاسخ پیدا نشد.",
        };
      }

      const parentDepth =
        parent.parentId === null
          ? 0
          : parent.parent?.parentId === null
            ? 1
            : 2;

      if (parentDepth >= MAX_REPLY_DEPTH) {
        return {
          ok: false,
          message: "امکان پاسخ‌گویی به این پیام وجود ندارد.",
        };
      }
    }

    const message = await prismadb.projectMessage.create({
      data: {
        content: content.trim(),
        type: parentId ? "RESPONSE" : "QUESTION",
        projectId: project.id,
        userId: session.user.id,
        parentId,
      },
      include: {
        user: true,
      },
    });

    return {
      ok: true,
      data: {
        ...message,
        replies: [],
      },
      message: parentId
        ? "پاسخ با موفقیت ثبت شد."
        : "پیام با موفقیت ثبت شد.",
    };
  } catch (error) {
    console.error("Create Project Message Error:", error);

    return {
      ok: false,
      message: "ثبت پیام با خطا مواجه شد.",
    };
  }
};