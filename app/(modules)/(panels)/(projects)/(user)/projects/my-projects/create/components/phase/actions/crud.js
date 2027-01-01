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

const updateProjectTargetAmount = async (tx, projectId) => {
  const result = await tx.phase.aggregate({
    where: {
      projectId,
    },
    _sum: {
      targetAmount: true,
    },
  });

  await tx.project.update({
    where: {
      id: projectId,
    },
    data: {
      targetAmount: result._sum.targetAmount ?? 0,
    },
  });
};

// export const createPhase = async (values, projectId) => {
//   const validateData = phaseSchema.safeParse(values);

//   if (!validateData.success) {
//     return {
//       ok: false,
//       status: 400,
//       message: "قرمت ديتاى ارسالى صحيح نميباشد",
//       errors: validateData.error.flatten().fieldErrors,
//     };
//   }

//   const { startDate, endDate, targetAmount, projectedRevenue, projectedProfit, ...rest } = validateData.data;

//   const data = await prismadb.phase.create({
//     data: {
//       ...rest,
//       startDate: toDateTime(values.startDate),
//       endDate: toDateTime(values.endDate),
//       targetAmount: Number(values.targetAmount),
//       projectedRevenue: Number(values.projectedRevenue),
//       projectedProfit: Number(values.projectedProfit),
//       project: {
//         connect: {
//           id: projectId,
//         },
//       },
//     },
//   });

//   return {
//     ok: true,
//     status: 201,
//     data,
//     message: "فاز جديد اضافه شد",
//   };
// };

export const createPhase = async (values, projectId) => {
  const validateData = phaseSchema.safeParse(values);

  if (!validateData.success) {
    return {
      ok: false,
      status: 400,
      message: "فرمت دیتای ارسالی صحیح نمی‌باشد",
      errors: validateData.error.flatten().fieldErrors,
    };
  }

  const {
    startDate,
    endDate,
    targetAmount,
    projectedRevenue,
    projectedProfit,
    ...rest
  } = validateData.data;

  const data = await prismadb.$transaction(async (tx) => {
    const phase = await tx.phase.create({
      data: {
        ...rest,
        startDate: toDateTime(startDate),
        endDate: toDateTime(endDate),
        targetAmount: Number(targetAmount ?? 0),
        projectedRevenue: Number(projectedRevenue ?? 0),
        projectedProfit: Number(projectedProfit ?? 0),
        project: {
          connect: {
            id: projectId,
          },
        },
      },
    });

    await updateProjectTargetAmount(tx, projectId);

    return phase;
  });

  return {
    ok: true,
    status: 201,
    data,
    message: "فاز جدید اضافه شد",
  };
};

export const getDataByProjectId = async (projectId) => {
  const data = await prismadb.phase.findMany({
    where: {
      projectId,
    },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "داده ارسال شد.",
  };
};

// export const updateById = async (values, id) => {
//   const validateData = phaseSchema.safeParse(values);

//   if (!validateData.success) {
//     return {
//       ok: false,
//       status: 400,
//       message: "قرمت ديتاى ارسالى صحيح نميباشد",
//       errors: validateData.error.flatten().fieldErrors,
//     };
//   }

//   const { startDate, endDate, targetAmount, projectedRevenue, projectedProfit, ...rest } = validateData.data;

//   const data = await prismadb.phase.update({
//     where: {
//       id,
//     },
//     data: {
//       ...rest,
//       startDate: toDateTime(values.startDate),
//       endDate: toDateTime(values.endDate),
//       targetAmount: Number(values.targetAmount),
//       projectedRevenue: Number(values.projectedRevenue),
//       projectedProfit: Number(values.projectedProfit),
//     },
//   });

//   return {
//     ok: true,
//     status: 200,
//     data,
//     message: "فاز مورد نظر ادیت شد",
//   };
// };

export const updateById = async (values, id) => {
  const validateData = phaseSchema.safeParse(values);

  if (!validateData.success) {
    return {
      ok: false,
      status: 400,
      message: "فرمت دیتای ارسالی صحیح نمی‌باشد",
      errors: validateData.error.flatten().fieldErrors,
    };
  }

  const {
    startDate,
    endDate,
    targetAmount,
    projectedRevenue,
    projectedProfit,
    ...rest
  } = validateData.data;

  const data = await prismadb.$transaction(async (tx) => {
    const currentPhase = await tx.phase.findUnique({
      where: {
        id,
      },
      select: {
        projectId: true,
      },
    });

    if (!currentPhase) return null;

    const phase = await tx.phase.update({
      where: {
        id,
      },
      data: {
        ...rest,
        startDate: toDateTime(startDate),
        endDate: toDateTime(endDate),
        targetAmount: Number(targetAmount ?? 0),
        projectedRevenue: Number(projectedRevenue ?? 0),
        projectedProfit: Number(projectedProfit ?? 0),
      },
    });

    await updateProjectTargetAmount(tx, currentPhase.projectId);

    return phase;
  });

  if (!data) {
    return {
      ok: false,
      status: 404,
      message: "فاز موردنظر پیدا نشد",
    };
  }

  return {
    ok: true,
    status: 200,
    data,
    message: "فاز موردنظر ویرایش شد",
  };
};

// export const deleteById = async (id) => {
//   const data = await prismadb.phase.delete({
//     where: {
//       id,
//     },
//   });

//   return {
//     ok: true,
//     status: 200,
//     data,
//     message: "فاز مورد نظر حذف شد",
//   };
// };

export const deleteById = async (id) => {
  const data = await prismadb.$transaction(async (tx) => {
    const phase = await tx.phase.findUnique({
      where: {
        id,
      },
      select: {
        projectId: true,
      },
    });

    if (!phase) return null;

    const deletedPhase = await tx.phase.delete({
      where: {
        id,
      },
    });

    await updateProjectTargetAmount(tx, phase.projectId);

    return deletedPhase;
  });

  if (!data) {
    return {
      ok: false,
      status: 404,
      message: "فاز موردنظر پیدا نشد",
    };
  }

  return {
    ok: true,
    status: 200,
    data,
    message: "فاز موردنظر حذف شد",
  };
};