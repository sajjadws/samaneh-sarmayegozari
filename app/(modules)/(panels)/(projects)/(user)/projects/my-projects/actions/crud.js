// "use server";

// import { auth } from "@/lib/auth/auth";
// import { prismadb } from "@/prisma/prismadb";
// import { headers } from "next/headers";

// export const getAllData = async (options = {}) => {
//   const session = await auth.api.getSession({
//     headers: await headers(),
//   });

//   if (!session) {
//     return {
//       ok: false,
//       status: 401,
//       message: "لطفاً ابتدا وارد حساب کاربری شوید.",
//     };
//   }

//   const searchString = options.q;
//   const page = options?.page || 1;
//   const perPage = options?.perPage || 10;

//   const skip = (page - 1) * perPage;
//   const take = perPage;

//   const searchFilter = [
//     {
//       description: {
//         contains: searchString,
//       },
//     },
//     {
//       user: {
//         name: {
//           contains: searchString,
//         },
//       },
//     },
//   ];

//   const where = {
//     OR: [...searchFilter],
//   };

//   const total = await prismadb.log.count({ where });

//   const data = await prismadb.log.findMany({
//     where,
//     // orderBy: {
//     //   createdAt: "desc"
//     // },
//     // select: {
//     //   id: true,
//     //   description: true,
//     //   type: true,
//     //   createdAt: true,
//     //   user: {
//     //     select: {
//     //       name: true,
//     //     },
//     //   },
//     // },
//     include: {
//       user: true,
//     },

//     skip,
//     take,
//   });

//   return {
//     ok: true,
//     status: 200,
//     data: {
//       data,
//       total,
//       page,
//       perPage,
//     },
//     massage: "داده ها ارسال شدند.",
//   };
// };



"use server";

import { auth } from "@/lib/auth/auth";
import { prismadb } from "@/prisma/prismadb";
import { headers } from "next/headers";

const projectStatuses = [
  "DRAFT",
  "PENDING",
  "REJECTED",
  "APPROVED",
  "IN_PROGRESS",
  "FUNDRAISING",
  "COMPLETED",
  "UPCOMING",
  "FUNDRAISING_FAILED",
  "SETTLED",
];

export const getAllData = async (options = {}) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return {
        ok: false,
        status: 401,
        message: "لطفاً ابتدا وارد حساب کاربری شوید.",
      };
    }

    const searchString = options.q?.trim() || "";
    const status = options.status;

    const page = Math.max(1, Number(options.page) || 1);
    const perPage = Math.max(1, Number(options.perPage) || 10);

    const skip = (page - 1) * perPage;

    const where = {
      userId: session.user.id,

      ...(status && projectStatuses.includes(status)
        ? { status }
        : {}),

      ...(searchString
        ? {
            OR: [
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
            ],
          }
        : {}),
    };

    const [total, data] = await Promise.all([
      prismadb.project.count({
        where,
      }),

      prismadb.project.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          title: true,
          fundedAmount: true,
          targetAmount: true,
          projectedRevenue: true,
          projectedProfit: true,
          status: true,
          startDate: true,
          endDate: true,
          createdAt: true,
          updatedAt: true,
        },
        skip,
        take: perPage,
      }),
    ]);

    return {
      ok: true,
      status: 200,
      data: {
        data,
        total,
        page,
        perPage,
      },
      message: "طرح‌ها با موفقیت دریافت شدند.",
    };
  } catch (error) {
    console.error("Get Projects Error:", error);

    return {
      ok: false,
      status: 500,
      message: "دریافت طرح‌ها با خطا مواجه شد.",
    };
  }
};