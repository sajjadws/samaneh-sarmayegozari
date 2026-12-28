"use server";

import { prismadb } from "@/prisma/prismadb";

export const getAllData = async (options = {}) => {
  const searchString = options.q;
  const page = options?.page || 1;
  const perPage = options?.perPage || 10;

  const skip = (page - 1) * perPage;
  const take = perPage;

  const searchFilter = [
    {
      description: {
        contains: searchString,
      },
    },
    {
      user: {
        name: {
          contains: searchString,
        },
      },
    },
  ];

  const where = {
    OR: [...searchFilter],
  };

  const total = await prismadb.log.count({ where });

  const data = await prismadb.log.findMany({
    where,
    // orderBy: {
    //   createdAt: "desc"
    // },
    // select: {
    //   id: true,
    //   description: true,
    //   type: true,
    //   createdAt: true,
    //   user: {
    //     select: {
    //       name: true,
    //     },
    //   },
    // },
    include: {
      user: true,
    },

    skip,
    take,
  });

  return {
    ok: true,
    status: 200,
    data: {
      data,
      total,
      page,
      perPage,
    },
    massage: "داده ها ارسال شدند.",
  };
};
