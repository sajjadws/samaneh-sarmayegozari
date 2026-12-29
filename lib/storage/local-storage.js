import { randomUUID } from "node:crypto";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";

const UPLOAD_URL = path.join(
  "media",
  "uploads"
);

const UPLOAD_ROOT = path.join(
  process.cwd(),
  "public",
  UPLOAD_URL
);

const FOLDERS = {
  image: "images",
  document: "documents",
};

export const saveFile = async (file, category, format) => {
  const folder = FOLDERS[category];
  const id = randomUUID();

  if (!folder) throw new Error("Invalid upload category");

  const directory = path.join(UPLOAD_ROOT, folder);

  await mkdir(directory, {
    recursive: true
  });

  const fileName = `${id}.${format}`;

  const filePath = path.join(directory, fileName);

  const buffer = Buffer.from(
    await file.arrayBuffer()
  );

  await writeFile(filePath, buffer, {
    flag: "wx"
  });

  return {
    id,
    fileName,
    category,
    filePath,
    fileUrl: `/${UPLOAD_URL}/${folder}/${fileName}`,
    size: file.size,
    mimeType: file.type
  };
};

export const deleteFile = async (category, fileName) => {
  const folder = FOLDERS[category];

  if (!folder) throw new Error("Invalid upload category");

  const filePath = path.join(UPLOAD_ROOT, folder, fileName);

  await unlink(filePath);
};