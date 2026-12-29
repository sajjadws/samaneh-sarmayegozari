import { prismadb } from "@/prisma/prismadb";

export const getAllData = async (options = {}) => {
  const searchString = options.q;
  const page = options?.page || 1;
  const perPage = options?.perPage || 10;

  const skip = (page - 1) * perPage;
  const take = perPage;

  const searchFilter = [
    {
      title: {
        contains: searchString,
      },
    },
  ];

  const where = {
    OR: [...searchFilter],
  };

  const total = await prismadb.ticket.count({ where });

  const data = await prismadb.ticket.findMany({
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
    // include: {
    //   user: true,
    // },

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

export const getDataById = async (id) => {
  const data = await prismadb.ticket.findUnique({
    where: {
      id: id,
    },

    include: {
      ticketMessages: {
        orderBy: {
          createdAt: "asc",
        },
      },

      user: true,
    },
  });

  if (!data) {
    return {
      ok: false,
      status: 404,
      data: null,
      message: "تیکت موردنظر پیدا نشد.",
    };
  }

  return {
    ok: true,
    status: 200,
    data,
    message: "اطلاعات تیکت دریافت شد.",
  };
};
