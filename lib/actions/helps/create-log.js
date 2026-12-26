import { logSchema } from "@/lib/validations/log";
import { prismadb } from "@/prisma/prismadb";

export const createLog = async (values) => {
  const validateData = logSchema.safeParse(values);

  if (!validateData.success) {
    return {
      ok: false,
      status: 400,
      message: "فرمت دیتای ارسالی صحیح نمیباشد",
      errors: validateData.error.flatten().fieldErrors,
    };
  }

  const data = await prismadb.log.create({
    data: {...values}
  });

  return {
    ok: true,
    status: 201,
    data,
    message: "لاگ جدید اضافه شد."
  };
};

// ticktes models
