"use server";

import { prismadb } from "@/prisma/prismadb";
import { TeamMemberSchema } from "../validations/team-member-schema.js";

export const getUsersTeam = async (search, take = 5) => {
  const data = await prismadb.user.findMany({
    where: {
      OR: [
        {
          name: {
            contains: search,
          },
        },
        {
          phoneNumber: {
            contains: search,
          },
        },
        {
          email: {
            contains: search,
          },
        },
        {
          username: {
            contains: search,
          },
        },
      ],
    },
    take,
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "کاربران دریافت شد.",
  };
};

export const createUserTeam = async (projectId, values) => {
  console.log(values);
  const validateData = TeamMemberSchema.safeParse(values);

  if (!validateData.success) {
    return {
      ok: false,
      status: 400,
      message: "فرمت دیتای ارسالی صحیح نمی‌باشد",
      errors: validateData.error.flatten().fieldErrors,
    };
  }

  const { name, ...rest } = values;

  const data = await prismadb.team.create({
    data: {
      ...rest,
      projectId,
    },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "کاربر به تیم اضافه شد.",
  };
};
