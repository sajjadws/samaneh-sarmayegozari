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

export const getDataByProjectId = async (projectId) => {
  const data = await prismadb.phase.findMany({
    where: {
      projectId,
    },
    // include: {
    //   project: true
    // },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "داده ارسال شد.",
  };
};

export const deleteById = async (id) => {
  if (!id) {
    return {
      ok: false,
      status: 400,
      message: "id مورد نظر وجود ندارد.",
    };
  }

  const data = await prismadb.phase.delete({
    where: {
      id,
    },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "کاربر مورد نظر حذف شد",
  };
};

export const updateById = async (values, id) => {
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

  const data = await prismadb.phase.update({
    where: {
      id,
    },
    data: {
      ...rest,
      startDate: toDateTime(values.startDate),
      endDate: toDateTime(values.endDate),
      targetAmount: Number(values.targetAmount),
      projectedRevenue: Number(values.projectedRevenue),
      projectedProfit: Number(values.projectedProfit),
    },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "کاربر مورد نظر حذف شد",
  };
};
