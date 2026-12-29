"use client";

import { Separator, Button, toast } from "@/miz/themes/react";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  IconArrowRight,
  IconFileDescription,
  IconImageInPicture,
  IconPlus,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { Modal } from "@/miz/themes/react";
import SuccessProject from "./success-project";
import { uploadProjectFiles } from "../actions/upload-file";
import { deleteProjectFile } from "../actions/delete-file";
import { getProjectFiles } from "../actions/get-file";

export default function DocumentsProjects({ setStep, projectId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [coverImage, setCoverImage] = useState(null);
  const [images, setImages] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [uploadingCount, setUploadingCount] = useState(0);
  const MAX_FILE_SIZE = 20 * 1024 * 1024;

  const uploadFiles = async (fieldName, files) => {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append(fieldName, file);
    });

    try {
      setUploadingCount((prev) => prev + 1);

      const res = await uploadProjectFiles(formData, projectId);

      if (!res?.ok) {
        throw new Error(res?.message || "Upload failed");
      }

      return res.data;
    } finally {
      setUploadingCount((prev) => prev - 1);
    }
  };

  const handleUploadFile = async (e, { fieldName, setState, multiple = false, preview = false }) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";

    if (!files.length) return;

    const totalSize = files.reduce((total, file) => total + file.size, 0);

    if (totalSize > MAX_FILE_SIZE) {
      toast.add({
        title: "مجموع حجم فایل‌ها نباید بیشتر از ۲۰ مگابایت باشد.",
        type: "error",
      });
      return;
    }

    const newFiles = files.map((file) => ({
      id: crypto.randomUUID(),
      docId: null,
      file,
      name: file.name,
      fileName: null,
      folderDate: null,
      fileUrl: null,
      ...(preview && { preview: URL.createObjectURL(file) }),
      size: file.size,
      uploading: true,
      error: false,
    }));

    if (multiple) {
      setState((prev) => [...prev, ...newFiles]);
    } else {
      setState(newFiles[0]);
      // setState(newFiles);
    }

    try {
      const data = await uploadFiles(fieldName, files);
      const uploadedFiles = multiple ? data[fieldName] : [data[fieldName]];

      setState((prev) => {
        const updateFile = (item, index) => {
          const uploadedFile = uploadedFiles[index];

          if (!uploadedFile) return item;

          if (item.preview?.startsWith("blob:")) {
            URL.revokeObjectURL(item.preview);
          }

          return {
            ...item,
            ...uploadedFile,
            id: item.id,
            docId: uploadedFile.docId,
            ...(preview ? { preview: uploadedFile.fileUrl } : { fileUrl: uploadedFile.fileUrl }),
            uploading: false,
          };
        };

        if (!multiple) {
          if (!prev || prev.id !== newFiles[0].id) return prev;

          return updateFile(prev, 0);
        }

        return prev.map((item) => {
          const index = newFiles.findIndex((file) => file.id === item.id);

          return index === -1 ? item : updateFile(item, index);
        });
      });
    } catch (error) {
      console.error(`${fieldName} upload failed:`, error);

      setState((prev) => {
        const updateError = (item) =>
          newFiles.some((file) => file.id === item.id) ? { ...item, uploading: false, error: true } : item;

        if (!multiple) {
          return prev?.id === newFiles[0].id ? updateError(prev) : prev;
        }

        return prev.map(updateError);
      });
    }
  };

  const handleSubmit = () => {
    if (uploadingCount > 0) return;

    const hasError = coverImage?.error || images.some((image) => image.error) || documents.some((doc) => doc.error);

    if (hasError) return;

    setIsOpen(true);
  };

  const removeUploadedFile = async (file) => {
    if (!file.fileName) return true;

    const res = await deleteProjectFile(file.docId, file.folderDate, file.fileName);

    if (!res?.ok) {
      throw new Error(res?.message || "Delete failed");
    }

    return true;
  };

  const removeFile = async (file, setState, single = false) => {
    if (!file) return;

    try {
      await removeUploadedFile(file);

      if (file.preview?.startsWith("blob:")) {
        URL.revokeObjectURL(file.preview);
      }

      setState((prev) => (single ? null : prev.filter((item) => item.id !== file.id)));
    } catch (error) {
      console.error("Remove file error:", error);

      toast.add({
        title: "حذف فایل انجام نشد.",
        type: "error",
      });
    }
  };

  const loadProjectFiles = async () => {
    const res = await getProjectFiles(projectId);

    if (!res?.ok) {
      toast.add({
        title: res?.message || "دریافت فایل‌ها با خطا مواجه شد.",
        type: "error",
      });
      return;
    }

    const files = res.data;

    const formatFile = (file) => {
      if (!file) return null;
      const parts = file.url.split("/");

      return {
        id: file.id,
        docId: file.id,
        name: file.name,
        fileName: parts.at(-1),
        folderDate: parts.at(-2),
        fileUrl: file.url,
        preview: file.type === "FEATURED_IMAGE" || file.type === "GALLERY" ? file.url : null,
        uploading: false,
        error: false,
      };
    };

    setCoverImage(formatFile(files.find((file) => file.type === "FEATURED_IMAGE")) || null);

    setImages(files.filter((file) => file.type === "GALLERY").map(formatFile));

    setDocuments(files.filter((file) => file.type === "DOCUMENT").map(formatFile));
  };

  useEffect(() => {
    if (projectId) {
      loadProjectFiles();
    }
  }, [projectId]);

  return (
    <>
      <div id="documents" className="bg-card-color radius-all-normal shadow-light d-flex flex-column gap-6 px-6 py-6">
        <div className="documents-header d-flex flex-column gap-1">
          <h2 className="txt-size-title font-weight-bold">اسناد و رسانه‌های طرح</h2>

          <p className="txt-size-normal text-color mb-2">
            مدارک و محتوای تصویری مرتبط با طرح سرمایه‌گذاری را بارگذاری کنید.
          </p>

          <Separator />
        </div>

        <div className="d-flex flex-column gap-4">
          <h3 className="txt-size-title font-weight-bold">۱. تصویر شاخص طرح</h3>

          <div className="cover-upload d-flex flex-column align-items-center justify-content-center gradient-light-primary gap-3 px-7 py-7">
            {coverImage ? (
              <div className="cover-preview position-relative w-100">
                {coverImage?.preview ? (
                  <Image
                    src={coverImage.preview}
                    alt="تصویر شاخص"
                    className="radius-all-large h-100 w-100 object-contain"
                    width={100}
                    height={200}
                    unoptimized
                  />
                ) : (
                  <p>تصویر هنوز آپلود نشده است.</p>
                )}

                <button
                  type="button"
                  className="remove-file d-flex justify-content-center align-items-center radius-all-full bg-danger-regular-color on-primary-color z-index-2 cursor-pointer"
                  onClick={() => removeFile(coverImage, setCoverImage, true)}
                >
                  <IconX size={20} stroke={2} />
                </button>
              </div>
            ) : (
              <>
                <div className="upload-icon">
                  <IconImageInPicture />
                </div>
                <p className="txt-size-normal font-weight-medium">تصویر اصلی طرح را بارگذاری کنید.</p>
                <small className="txt-size-subtitle secondary-text-color">PNG , JPG</small>

                <label className="upload-button d-flex align-items-center justify-content-center bg-button-color button-text-color radius-all-normal txt-size-subtitle font-weight-medium cursor-pointer px-5 py-3">
                  انتخاب تصویر
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={(e) =>
                      handleUploadFile(e, {
                        fieldName: "coverImage",
                        setState: setCoverImage,
                        preview: true,
                      })
                    }
                    hidden
                  />
                </label>
              </>
            )}
          </div>
        </div>

        <div className="d-flex flex-column gap-4">
          <h3 className="txt-size-title font-weight-bold text-color">۲. تصاویر طرح</h3>

          <p className="txt-size-normal font-weight-medium secondary-text-color">
            تصاویر محیط، محصولات یا مراحل اجرای پروژه
          </p>

          <div className="gallery-upload d-flex align-items-center flex-wrap gap-4 px-12 py-6">
            {images.map((image) => (
              <div className="gallery-item position-relative radius-all-normal overflow-hidden" key={image.id}>
                {image.uploading ? (
                  <img src={image.preview} alt={image.name} className="h-100 w-100 object-cover opacity-5" />
                ) : image.error ? (
                  <img src={image.preview} alt={image.name} className="h-100 w-100 object-cover opacity-0" />
                ) : (
                  <img src={image.preview} alt={image.name} className="h-100 w-100 object-cover" />
                )}

                <button
                  type="button"
                  className="remove-file d-flex justify-content-center align-items-center txt-size-title radius-all-full bg-danger-regular-color on-primary-color z-index-2 cursor-pointer"
                  onClick={() => removeFile(image, setImages)}
                >
                  <IconX size={20} stroke={2} />
                </button>
              </div>
            ))}

            <label className="add-image gradient-light-primary radius-all-normal d-flex flex-column align-items-center justify-content-center cursor-pointer gap-2">
              <IconPlus />
              <small className="txt-size-subtitle">افزودن تصویر</small>
              <input
                type="file"
                accept="image/png,image/jpeg"
                multiple
                onChange={(e) =>
                  handleUploadFile(e, {
                    fieldName: "images",
                    setState: setImages,
                    multiple: true,
                    preview: true,
                  })
                }
                hidden
              />
            </label>
          </div>
        </div>

        <div className="documents-section d-flex flex-column gap-4">
          <h3 className="txt-size-title font-weight-bold">۳. مدارک و فایل‌ها</h3>

          <div className="documents-upload d-flex flex-column gap-4 px-12 py-6">
            {documents.map((doc) => (
              <div
                className="document-item d-flex align-items-center primary-border-right justify-content-space-between bg-card-color shadow-light radius-all-normal px-6 py-4"
                key={doc.id}
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="document-icon d-flex justify-content-center align-items-center text-color bg-primary-light-color radius-all-small">
                    <IconFileDescription size={28} stroke={1.2} />
                  </div>
                  <div className="document-details justify-content-start d-flex flex-column gap-3">
                    <strong className="txt-size-normal font-weight-medium text-color">{doc.name}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="delete-document d-flex align-items-center justify-content-center danger-regular-color border-none"
                  onClick={() => removeFile(doc, setDocuments)}
                >
                  <IconTrash size={24} stroke={1.8} />
                </button>
              </div>
            ))}

            <div className="add-document d-flex align-items-center justify-content-space-between gradient-light-primary primary-border-right radius-all-normal px-6 py-4">
              <div className="add-document-info d-flex flex-column gap-3">
                <strong className="txt-size-normal font-weight-medium text-color">افزودن مدرک جدید</strong>
                <span className="secondary-text-color txt-size-subtitle">PDF , DOCX , XLSX</span>
              </div>

              <label className="choose-document bg-primary-color on-primary-color radius-all-small txt-size-normal font-size-sm-small font-weight-medium px-4 py-2">
                انتخاب فایل
                <input
                  type="file"
                  accept=".pdf,.docx,.xlsx"
                  multiple
                  onChange={(e) =>
                    handleUploadFile(e, {
                      fieldName: "documents",
                      setState: setDocuments,
                      multiple: true,
                    })
                  }
                  hidden
                />
              </label>
            </div>
          </div>
        </div>

        <div className="documents-footer d-flex align-items-center justify-content-space-between gap-4">
          <Button type="submit" onClick={() => setStep(2)}>
            <IconArrowRight />
            مرحله قبل
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={uploadingCount > 0}>
            {uploadingCount > 0 ? "در حال آپلود..." : "ثبت"}
          </Button>
        </div>
      </div>

      <Modal
        classNameContent={"max-w-80 max-w-lg-70 max-w-md-90 max-w-sm-98"}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={" "}
        className="modal-success"
      >
        <SuccessProject />
      </Modal>
    </>
  );
}
