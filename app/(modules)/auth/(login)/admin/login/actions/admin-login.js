"use server";

import { prismadb } from "@/prisma/prismadb";

export const adminLogin = async (values) => {
  const user = await prismadb.user.findMany();
  console.log("user", user);
};
