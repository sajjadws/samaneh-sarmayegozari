"use server";

import { prismadb } from "@/prisma/prismadb";

export const getProjectsWithFilter = async (searchString) => {
  const searchFilter = [
    { title: { contains: searchString } },
    { description: { contains: searchString } },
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

  const projects = await prismadb.project.findMany({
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
      _count: {
        select: {
          transactions: {
            where: {
              type: "PARTICIPATION",
            },
          },
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  const transactionAmounts = await prismadb.transaction.groupBy({
    by: ["projectId"],
    where: {
      type: "PARTICIPATION",
      projectId: {
        in: projects.map((project) => project.id),
      },
    },
    _min: {
      amount: true,
    },
    _max: {
      amount: true,
    },
  });

  const amountsMap = new Map(
    transactionAmounts.map((item) => [item.projectId, item])
  );

  const data = projects.map((project) => {
    const amounts = amountsMap.get(project.id);

    return {
      ...project,
      minInvestment: amounts?._min.amount ?? null,
      maxInvestment: amounts?._max.amount ?? null,
    };
  });

  return {
    ok: true,
    status: 200,
    data,
    message: "پروژه ها دریافت شد",
  };
};