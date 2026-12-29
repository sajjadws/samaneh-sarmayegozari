"use server";

import { deleteFile, saveFile } from "@/lib/storage/local-storage";

export const uploadProjectFiles = async (formData) => {
  const results = {
    coverImage: null,
    images: [],
    documents: [],
  };

  const coverImage = formData.get("coverImage");

  if (coverImage?.size > 0) {
    const format = coverImage.name.split(".").pop().toLowerCase();

    results.coverImage = await saveFile(coverImage, "image", format);
  }

  const images = formData.getAll("images");

  for (const file of images) {
    if (!file.size) continue;

    const format = file.name.split(".").pop().toLowerCase();

    const result = await saveFile(file, "image", format);

    results.images.push(result);
  }

  const documents = formData.getAll("documents");

  for (const file of documents) {
    if (!file.size) continue;

    const format = file.name.split(".").pop().toLowerCase();

    const result = await saveFile(file, "document", format);

    results.documents.push(result);
  }

  return {
    ok: true,
    data: results,
  };
};