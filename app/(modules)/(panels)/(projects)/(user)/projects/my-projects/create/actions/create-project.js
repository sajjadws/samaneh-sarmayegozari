"use server";
import { prismadb } from "@/prisma/prismadb";
import { mainInfoSchema } from "../validations/main-info-schema";

export const createProjectBasicInformation = async (values) => {
  // const validateData = mainInfoSchema.safeParse(values);

  // if (!validateData) {
  //   return {
  //     ok: false,
  //     status: 400,
  //     message: "فرمت دیتای ارسالی صحیح نمیباشد",
  //     errors: validateData.error.flatten().fieldErrors,
  //   };
  // }

  const data = await prismadb.project.create({
    data: {...values}
  });

  return {
    ok: true,
    status: 201,
    data,
    message: "پروژه جدید اضافه شد",
  };
};



// step 1 => submit => creteProject and status draft
// step 2 => submit => createPhase stitc click on next step send original data
// step 3 => submit => check if phonenumber is not in users crea in team with id null user
// step 4 => submit =>