"use server";

import { prismadb } from "@/prisma/prismadb";

export const getProjectFiles = async (projectId) => {
  try {
    const data = await prismadb.projectFile.findMany({
      where: {
        projectId,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return {
      ok: true,
      status: 200,
      data,
      message: "فایل‌های پروژه دریافت شدند.",
    };
  } catch (error) {
    console.error("Get project files error:", error);

    return {
      ok: false,
      status: 500,
      data: null,
      message: "دریافت فایل‌های پروژه با خطا مواجه شد.",
    };
  }
};
