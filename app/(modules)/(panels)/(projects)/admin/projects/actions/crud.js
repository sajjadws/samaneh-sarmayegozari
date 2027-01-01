"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { prismadb } from "@/prisma/prismadb";

const statusMap = {
  pending: "PENDING",
  approved: "APPROVED",
  rejected: "REJECTED",
  in_progress: "IN_PROGRESS",
  fundraising: "FUNDRAISING",
  completed: "COMPLETED",
};

const targetAmountRanges = {
  less_than_1_billion: {
    lt: 1_000_000_000n,
  },
  "1_to_5_billion": {
    gte: 1_000_000_000n,
    lt: 5_000_000_000n,
  },
  "5_to_7_billion": {
    gte: 5_000_000_000n,
    lte: 7_000_000_000n,
  },
  greater_than_7_billion: {
    gt: 7_000_000_000n,
  },
};

export const getAllData = async ({ page = 1, perPage = 10, q = "", status = "", targetAmount = "" } = {}) => {
  try {
    1;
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

    if (session?.user?.rolePerm !== "ADMIN") {
      return {
        ok: false,
        status: 403,
        message: "شما دسترسی لازم برای مشاهده این اطلاعات را ندارید.",
      };
    }

    const currentPage = Math.max(Number(page) || 1, 1);
    const pageSize = Math.min(Math.max(Number(perPage) || 10, 1), 100);

    const where = {};

    if (q.trim()) {
      where.OR = [
        {
          title: {
            contains: q.trim(),
          },
        },
        {
          description: {
            contains: q.trim(),
          },
        },
      ];
    }

    if (statusMap[status]) {
      where.status = statusMap[status];
    }

    if (targetAmountRanges[targetAmount]) {
      where.targetAmount = targetAmountRanges[targetAmount];
    }

    const [projects, total] = await prismadb.$transaction([
      prismadb.project.findMany({
        where,
        skip: (currentPage - 1) * pageSize,
        take: pageSize,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          title: true,
          description: true,
          fundedAmount: true,
          targetAmount: true,
          status: true,
          createdAt: true,
        },
      }),

      prismadb.project.count({
        where,
      }),
    ]);

    const data = projects.map((project) => {
      const fundedAmount = Number(project.fundedAmount ?? 0n);
      const targetAmount = Number(project.targetAmount ?? 0n);

      return {
        ...project,
        fundedAmount,
        targetAmount,
        progressPercentage: targetAmount > 0 ? Math.min(Math.round((fundedAmount / targetAmount) * 100), 100) : 0,
      };
    });

    return {
      ok: true,
      status: 200,
      data: {
        data,
        total,
        page: currentPage,
        perPage: pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  } catch (error) {
    console.error("Get projects error:", error);

    return {
      ok: false,
      status: 500,
      message: "دریافت اطلاعات طرح‌ها با خطا مواجه شد.",
    };
  }
};
