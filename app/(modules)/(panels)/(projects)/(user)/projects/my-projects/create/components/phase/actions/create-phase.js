"use server";
import { prismadb } from "@/prisma/prismadb";
import { phaseSchema } from "../validations/phase-chema";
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

export const createPhase = async (values, projectId) => {
  const validateData = phaseSchema.safeParse(values);

  if (!validateData.success) {
    return {
      ok: false,
      status: 400,
      message: "قرمت ديتاى ارسالى صحيح نميباشد",
      errors: validateData.error.flatten().fieldErrors,
    };
  }

  const { startDate, endDate, targetAmount, projectedRevenue, projectedProfit, ...rest } = validateData.data;

  const data = await prismadb.phase.create({
    data: {
      ...rest,
      startDate: toDateTime(values.startDate),
      endDate: toDateTime(values.endDate),
      targetAmount: Number(values.targetAmount),
      projectedRevenue: Number(values.projectedRevenue),
      projectedProfit: Number(values.projectedProfit),
      project: {
        connect: {
          id: projectId,
        },
      },
    },
  });

  return {
    ok: true,
    status: 201,
    data,
    message: "فاز جديد اضافه شد",
  };
};

// step 1 => submit => creteProject and status draft
// step 2 => submit => createPhase stitc click on next step send original data
// step 3 => submit => check if phonenumber is not in users crea in team with id null user
// step 4 => submit =>
