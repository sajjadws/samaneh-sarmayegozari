"use server";

import { prismadb } from "@/prisma/prismadb";
import { mainInfoSchema } from "../validations/main-info-schema";
import { toGregorian } from "jalaali-js";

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
    },
    update: {
      ...rest,
      startDate: toDateTime(startDate),
      endDate: toDateTime(endDate),
    },
  });

  return {
    ok: true,
    status: 201,
    data,
    message: projectId ? "پروژه آپدیت شد" : "پروژه جدید اضافه شد",
  };
};


// * step 1 => submit => creteProject and status draft
// step 2 => submit => createPhase delete update
// step 3 => submit => check if phonenumber is not in users crea in team with id null user
// step 4 => submit =>
