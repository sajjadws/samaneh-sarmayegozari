"use server";

import { prismadb } from "@/prisma/prismadb";
import { mainInfoSchema } from "../validations/main-info-schema";
import { toGregorian } from "jalaali-js";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

const toDateTime = (value) => {
  const normalized = value
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .replace(/-/g, "/");

  const [jy, jm, jd] = normalized.split("/").map(Number);

  const { gy, gm, gd } = toGregorian(jy, jm, jd);

  return new Date(Date.UTC(gy, gm - 1, gd));
};

export const createProjectBasicInformation = async (values, projectId) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.id) {
    return {
      ok: false,
      status: 401,
      message: "لطفاً ابتدا وارد حساب کاربری شوید.",
    };
  }

  const validateData = mainInfoSchema.safeParse(values);

  if (!validateData.success) {
    return {
      ok: false,
      status: 400,
      message: "فرمت دیتای ارسالی صحیح نمی‌باشد",
      errors: validateData.error.flatten().fieldErrors,
    };
  }

  const { startDate, endDate, ...rest } = validateData.data;

  const data = await prismadb.project.upsert({
    where: {
      id: projectId || "",
    },
    create: {
      ...rest,
      startDate: toDateTime(startDate),
      endDate: toDateTime(endDate),
      userId: session?.user?.id,
    },
    update: {
      ...rest,
      startDate: toDateTime(startDate),
      endDate: toDateTime(endDate),
      userId: session?.user?.id,
    },
  });

  return {
    ok: true,
    status: 201,
    data,
    message: projectId ? "پروژه آپدیت شد" : "پروژه جدید اضافه شد",
  };
};

export const getProjectBasicInformation = async (projectId) => {
  try {
    if (!projectId) {
      return {
        ok: false,
        message: "شناسه پروژه معتبر نیست.",
      };
    }

    const project = await prismadb.project.findUnique({
      where: {
        id: projectId,
      },
      select: {
        title: true,
        description: true,
        activityArea: true,
        productOrService: true,
        technicalDescription: true,
        implementationLocation: true,
        implementationMethod: true,
        startDate: true,
        endDate: true,
      },
    });

    if (!project) {
      return {
        ok: false,
        message: "اطلاعات پروژه یافت نشد.",
      };
    }

    return {
      ok: true,
      data: project,
    };
  } catch (error) {
    console.error("خطا در دریافت اطلاعات اصلی پروژه:", error);

    return {
      ok: false,
      message: "خطا در دریافت اطلاعات پروژه.",
    };
  }
};

// * step 1 => submit => creteProject and status draft
// step 2 => submit => createPhase delete update
// step 3 => submit => check if phonenumber is not in users crea in team with id null user
// step 4 => submit =>
