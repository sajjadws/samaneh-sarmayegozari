"use server";

import { prismadb } from "@/prisma/prismadb";

export const createParticipationTransaction = async ({
  projectId,
  userId,
  amount,
}) => {
  try {
    await prismadb.$transaction(async (tx) => {
      await tx.transaction.create({
        data: {
          projectId,
          userId,
          type: "PARTICIPATION",
          amount,
        },
      });

      await tx.project.update({
        where: { id: projectId },
        data: {
          fundedAmount: {
            increment: amount,
          },
        },
      });
    });

    return {
      ok: true,
      status: 200,
      message: "مشارکت با موفقیت ثبت شد.",
    };
  } catch (error) {
    console.error("Create participation error:", error);

    return {
      ok: false,
      status: 500,
      message: "ثبت مشارکت ناموفق بود.",
    };
  }
};