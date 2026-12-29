"use server";

import { deleteFile } from "@/lib/storage/local-storage";
import { prismadb } from "@/prisma/prismadb";

export const deleteProjectFile = async (docId, folderDate, fileName) => {
  try {
    await deleteFile(folderDate, fileName);

    const data = await prismadb.projectFile.delete({
      where: {
        id: docId,
      },
    });

    return {
      ok: true,
      status: 200,
      data,
      message: "فایل با موفقیت حذف شد.",
    };
  } catch (error) {
    console.error("Delete file error:", error);

    return {
      ok: false,
      status: 500,
      message: "حذف فایل با خطا مواجه شد.",
    };
  }
};
