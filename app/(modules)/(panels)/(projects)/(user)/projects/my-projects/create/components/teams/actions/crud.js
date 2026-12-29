import { prismadb } from "@/prisma/prismadb";

export const getUsers = async (search, take = 5) => {
  const data = await prismadb.team.findMany({
    where: {
      fullName: {
        contains: search
      },
      user: {
        phoneNumber: {
          contains: search
        }
      }
    },
    take,
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "کاربران دریافت شد."
  };
}