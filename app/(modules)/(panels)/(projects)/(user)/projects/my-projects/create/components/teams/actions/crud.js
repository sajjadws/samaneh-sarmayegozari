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
  const validateData = TeamMemberSchema.safeParse(values);

  if (!validateData.success) {
    return {
      ok: false,
      status: 400,
      message: "فرمت دیتای ارسالی صحیح نمی‌باشد",
      errors: validateData.error.flatten().fieldErrors,
    };
  }

  const data = await prismadb.team.create({
    data: {
      ...values,
      projectId,
    },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "عضو جدید به تیم اضافه شد.",
  };
};

export const getDataByProjectId = async (projectId) => {
  const data = await prismadb.team.findMany({
    where: {
      projectId,
    },
    include: {
      user: {
        select: {
          name: true,
        },
      },
    },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "داده ارسال شد.",
  };
};

export const updateById = async (values, id) => {
  const validateData = TeamMemberSchema.safeParse(values);

  if (!validateData.success) {
    return {
      ok: false,
      status: 400,
      message: "قرمت ديتاى ارسالى صحيح نميباشد",
      errors: validateData.error.flatten().fieldErrors,
    };
  }

  const data = await prismadb.team.update({
    where: {
      id,
    },
    data: {
      ...values,
    },
    include: {
      user: {
        select: {
          name: true,
        },
      },
    },
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "کاربر مورد نظر ادیت شد",
  };
};

export const deleteById = async (id) => {
  const data = await prismadb.team.delete({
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
