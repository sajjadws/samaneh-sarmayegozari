// "use server";

// import { prismadb } from "@/prisma/prismadb";

// export const getProjectDetails = async (projectId) => {
//   try {
//     const [project, transactionStats] = await Promise.all([
//       prismadb.project.findUnique({
//         where: { id: projectId },
//         include: {
//           files: {
//             orderBy: { createdAt: "asc" },
//           },
//           team: {
//             orderBy: { createdAt: "asc" },
//           },
//           phases: {
//             orderBy: { createdAt: "asc" },
//           },
//         },
//       }),

//       prismadb.transaction.aggregate({
//         where: {
//           projectId,
//           type: "PARTICIPATION",
//         },
//         _count: {
//           _all: true,
//         },
//         _min: {
//           amount: true,
//         },
//         _max: {
//           amount: true,
//         },
//       }),
//     ]);

//     if (!project) {
//       return {
//         ok: false,
//         status: 404,
//         message: "پروژه موردنظر پیدا نشد.",
//       };
//     }

//     return {
//       ok: true,
//       status: 200,
//       data: {
//         ...project,
//         fundedAmount: project.fundedAmount ?? 0,
//         participationCount: transactionStats._count._all,
//         minInvestment: transactionStats._min.amount,
//         maxInvestment: transactionStats._max.amount,
//       },
//       message: "اطلاعات پروژه دریافت شد.",
//     };
//   } catch (error) {
//     console.error("Get project details error:", error);

//     return {
//       ok: false,
//       status: 500,
//       message: "دریافت اطلاعات پروژه ناموفق بود.",
//     };
//   }
// };

"use server";

import { prismadb } from "@/prisma/prismadb";

export const getProjectDetails = async (projectId) => {
  try {
    const [project, transactionStats] = await Promise.all([
      prismadb.project.findUnique({
        where: { id: projectId },
        include: {
          files: {
            orderBy: { createdAt: "asc" },
          },
          team: {
            orderBy: { createdAt: "asc" },
            include: {
              user: {
                select: {
                  name: true,
                  userInformation: {
                    select: {
                      history: true,
                    },
                  },
                },
              },
            },
          },
          phases: {
            orderBy: { createdAt: "asc" },
          },
          projectMessages: {
            where: {
              parentId: null,
              type: "QUESTION",
            },
            orderBy: {
              createdAt: "desc",
            },
            include: {
              user: true,
              replies: {
                where: {
                  type: "RESPONSE",
                },
                orderBy: {
                  createdAt: "asc",
                },
                include: {
                  user: true,
                  replies: {
                    where: {
                      type: "RESPONSE",
                    },
                    orderBy: {
                      createdAt: "asc",
                    },
                    include: {
                      user: true,
                    },
                  },
                },
              },
            },
          },
          progressReports: {
            orderBy: {
              createdAt: "desc",
            },
          },
        },
      }),

      prismadb.transaction.aggregate({
        where: {
          projectId,
          type: "PARTICIPATION",
        },
        _count: {
          _all: true,
        },
        _min: {
          amount: true,
        },
        _max: {
          amount: true,
        },
      }),
    ]);

    if (!project) {
      return {
        ok: false,
        status: 404,
        message: "پروژه موردنظر پیدا نشد.",
      };
    }

    return {
      ok: true,
      status: 200,
      data: {
        ...project,
        fundedAmount: project.fundedAmount ?? 0,
        participationCount: transactionStats._count._all,
        minInvestment: transactionStats._min.amount,
        maxInvestment: transactionStats._max.amount,
      },
      message: "اطلاعات پروژه دریافت شد.",
    };
  } catch (error) {
    console.error("Get project details error:", error);

    return {
      ok: false,
      status: 500,
      message: "دریافت اطلاعات پروژه ناموفق بود.",
    };
  }
};
