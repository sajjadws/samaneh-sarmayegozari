// "use server";

// import { saveFile } from "@/lib/storage/local-storage";

// export const uploadProjectFiles = async (formData) => {
//   try {
//     const data = {
//       coverImage: null,
//       images: [],
//       documents: [],
//     };

//     const coverImage = formData.get("coverImage");

//     if (coverImage?.size > 0) {
//       data.coverImage = await saveFile(coverImage);
//     }

//     const images = formData.getAll("images");

//     for (const file of images) {
//       if (!file.size) continue;
//       data.images.push(await saveFile(file));
//     }

//     const documents = formData.getAll("documents");

//     for (const file of documents) {
//       if (!file.size) continue;
//       data.documents.push(await saveFile(file));
//     }

//     return {
//       ok: true,
//       status: 200,
//       data,
//       message: "فایل‌ها با موفقیت آپلود شدند.",
//     };
//   } catch (error) {
//     console.error("Upload files error:", error);

//     return {
//       ok: false,
//       status: 500,
//       data: null,
//       message: "آپلود فایل‌ها با خطا مواجه شد.",
//     };
//   }
// };






"use server";

import { saveFile } from "@/lib/storage/local-storage";
import { prismadb } from "@/prisma/prismadb";

export const uploadProjectFiles = async (formData, projectId) => {
  try {
    if (!projectId) {
      return {
        ok: false,
        status: 400,
        data: null,
        message: "شناسه پروژه معتبر نیست.",
      };
    }

    const data = {
      coverImage: null,
      images: [],
      documents: [],
    };

    const saveAndCreateDoc = async (file, type) => {
      // ذخیره فایل روی سرور
      const uploadedFile = await saveFile(file);

      // ذخیره اطلاعات فایل در دیتابیس
      const data = await prismadb.projectFile.create({
        data: {
          url: uploadedFile.fileUrl,
          name: uploadedFile.originalName,
          type,
          description: "",
          projectId,
        },
      });

      return {
        ...uploadedFile,
        docId: data.id,
      };
    };

    // تصویر شاخص
    const coverImage = formData.get("coverImage");

    if (coverImage?.size > 0) {
      data.coverImage = await saveAndCreateDoc(
        coverImage,
        "FEATURED_IMAGE"
      );
    }

    // تصاویر گالری
    const images = formData.getAll("images");

    for (const file of images) {
      if (!file.size) continue;

      data.images.push(
        await saveAndCreateDoc(file, "GALLERY")
      );
    }

    // اسناد پروژه
    const documents = formData.getAll("documents");

    for (const file of documents) {
      if (!file.size) continue;

      data.documents.push(
        await saveAndCreateDoc(file, "DOCUMENT")
      );
    }

    return {
      ok: true,
      status: 200,
      data,
      message: "فایل‌ها با موفقیت آپلود و ثبت شدند.",
    };
  } catch (error) {
    console.error("Upload files error:", error);

    return {
      ok: false,
      status: 500,
      data: null,
      message: "آپلود یا ثبت اطلاعات فایل‌ها با خطا مواجه شد.",
    };
  }
};