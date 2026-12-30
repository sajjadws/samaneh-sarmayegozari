"use server";

import { prismadb } from "@/prisma/prismadb";

export const getProjectsWithFilter = async (searchString) => {
  const searchFilter = [
    {
      title: {
        contains: searchString,
      },
    },
    {
      description: {
        contains: searchString,
      },
    },
  ];

  const andFilters = [
    { OR: searchFilter },
    {
      status: {
        notIn: ["DRAFT", "PENDING", "REJECTED", "APPROVED"],
      },
    },
  ];

  const where = {
    AND: andFilters,
  };

  const data = await prismadb.project.findMany({
    where,
    include: {
      files: {
        where: {
          type: "FEATURED_IMAGE",
        },
        select: {
          url: true,
          type: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc"
    }
    // skip,
    // take,
    // where: {},
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "پروژه ها دریافت شد",
  };
};
