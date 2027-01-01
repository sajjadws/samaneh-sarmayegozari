"use server";

import { prismadb } from "@/prisma/prismadb";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";

export async function getProjectById(projectId) {
  if (!projectId) return null;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user || session.user.rolePerm !== "ADMIN") {
    throw new Error("شما دسترسی لازم برای مشاهده این اطلاعات را ندارید.");
  }

  const project = await prismadb.project.findUnique({
    where: {
      id: projectId,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
        },
      },

      team: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          createdAt: "asc",
        },
      },

      files: {
        where: {
          status: 1,
        },
        orderBy: {
          createdAt: "desc",
        },
      },

      phases: {
        orderBy: {
          startDate: "asc",
        },
      },

      transactions: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },

      progressReports: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  return JSON.parse(JSON.stringify(project, (_, value) => (typeof value === "bigint" ? value.toString() : value)));
}
