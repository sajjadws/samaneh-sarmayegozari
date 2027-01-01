"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { prismadb } from "@/prisma/prismadb";

export const createProjectProgressReport = async ({ projectId, title, description }) => {
  try {
    if (!projectId || !title?.trim() || !description?.trim()) {
      return {
        ok: false,
        message: "لطفاً تمام فیلدها را تکمیل کنید.",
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

    const project = await prismadb.project.findFirst({
      where: {
        id: projectId,
        userId: session.user.id,
      },
      select: {
        id: true,
      },
    });

    if (!project) {
      return {
        ok: false,
        message: "پروژه موردنظر پیدا نشد.",
      };
    }

    const report = await prismadb.projectProgressReport.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        projectId: project.id,
      },
    });

    return {
      ok: true,
      data: report,
      message: "گزارش پیشرفت با موفقیت ثبت شد.",
    };
  } catch (error) {
    console.error("Create Project Progress Report Error:", error);

    return {
      ok: false,
      message: "ثبت گزارش پیشرفت با خطا مواجه شد.",
    };
  }
};
