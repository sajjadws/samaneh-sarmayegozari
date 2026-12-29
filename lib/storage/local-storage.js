import { randomUUID } from "node:crypto";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";

const UPLOAD_URL = "media/uploads";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "media", "uploads");

const getFolderDate = (date) => {
  const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((item) => item.type === "year").value;
  const month = parts.find((item) => item.type === "month").value;
  const day = parts.find((item) => item.type === "day").value;

  return `${year}-${month}-${day}`;
};

const getFileDate = (date) => {
  const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type) => parts.find((item) => item.type === type).value;

  return `${get("year")}${get("month")}${get("day")}${get("hour")}${get("minute")}${get("second")}`;
};

export const saveFile = async (file) => {
  const now = new Date();

  const folderDate = getFolderDate(now);
  const fileDate = getFileDate(now);

  // پوشه مربوط به تاریخ امروز
  const directory = path.join(UPLOAD_ROOT, folderDate);

  await mkdir(directory, {
    recursive: true,
  });

  // استخراج نام و پسوند فایل اصلی
  const extension = path.extname(file.name);
  const originalName = path.basename(file.name, extension);

  // پاک‌سازی نام فایل
  const safeName =
    originalName
      .replace(/[^\p{L}\p{N}_-]/gu, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "file";

  const fileName = `${safeName}-${fileDate}${extension}`;

  const filePath = path.join(directory, fileName);

  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(filePath, buffer, {
    flag: "wx",
  });

  // return {
  //   id: randomUUID(),
  //   fileName,
  //   folderDate,
  //   filePath,
  //   fileUrl: `/${UPLOAD_URL}/${folderDate}/${fileName}`,
  //   size: file.size,
  //   mimeType: file.type,
  // };
  return {
    id: randomUUID(),
    fileName,
    originalName: file.name,
    folderDate,
    filePath,
    fileUrl: `/${UPLOAD_URL}/${folderDate}/${fileName}`,
    size: file.size,
    mimeType: file.type,
  };
};

export const deleteFile = async (folderDate, fileName) => {
  // اعتبارسنجی تاریخ پوشه
  if (!/^\d{4}-\d{2}-\d{2}$/.test(folderDate)) {
    throw new Error("Invalid folder date");
  }

  // اعتبارسنجی نام فایل
  if (!fileName || fileName === "." || fileName === ".." || path.basename(fileName) !== fileName) {
    throw new Error("Invalid file name");
  }

  const filePath = path.join(UPLOAD_ROOT, folderDate, fileName);

  await unlink(filePath);
};
