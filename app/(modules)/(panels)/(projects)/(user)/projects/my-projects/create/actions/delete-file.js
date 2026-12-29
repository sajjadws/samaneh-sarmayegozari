"use server";

import { deleteFile } from "@/lib/storage/local-storage";

export const deleteProjectFile = async (category, fileName) => {
  try {
    await deleteFile(category, fileName);

    return {
      ok: true,
      message: "فایل با موفقیت حذف شد.",
    };
  } catch (error) {
    console.error("Delete file error:", error);

    return {
      ok: false,
      message: "حذف فایل انجام نشد.",
    };
  }
};