"use server";

import { prismadb } from "@/prisma/prismadb";

export const getDataById = async (id) => {
  const data = await prismadb.phase.findUnique({
    where: {
      id,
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