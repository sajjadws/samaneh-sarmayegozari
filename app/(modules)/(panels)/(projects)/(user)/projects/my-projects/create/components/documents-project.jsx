"use client";

import { Separator, Button } from "@/miz/themes/react";
import { useState } from "react";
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

export default function DocumentsProjects({ setStep }) {
  const [isOpen, setIsOpen] = useState(false);
  const [coverImage, setCoverImage] = useState(null);
  const [images, setImages] = useState([]);
  const [documents, setDocuments] = useState([]);

  const handleCoverImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setCoverImage(URL.createObjectURL(file));
    }
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);

    setImages((prev) => [
      ...prev,
      ...files.map((file) => ({
        name: file.name,
        preview: URL.createObjectURL(file),
      })),
    ]);
  };

  const handleDocuments = (e) => {
    const files = Array.from(e.target.files);
    setDocuments((prev) => [...prev, ...files]);
  };

  return (
    <>
      <div className="bg-card-color radius-all-normal shadow-light d-flex flex-column gap-6 px-6 py-6">
        <div className="documents-header d-flex flex-column gap-1">
          <h2 className="txt-size-title font-weight-bold">اسناد و رسانه‌های طرح</h2>

          <p className="txt-size-normal text-color mb-2">
            مدارک و محتوای تصویری مرتبط با طرح سرمایه‌گذاری را بارگذاری کنید.
          </p>

          <Separator />
        </div>

        <section className="d-flex flex-column gap-4">
          <h3 className="txt-size-title font-weight-bold">۱. تصویر شاخص طرح</h3>

          <div className="cover-upload d-flex flex-column align-items-center justify-content-center bg-primary-light-color gap-3 px-7 py-7">
            {coverImage ? (
              <div className="cover-preview position-relative w-100">
                <Image
                  src={coverImage}
                  alt="تصویر شاخص"
                  className="radius-all-large h-100 w-100 object-contain"
                  width={100}
                  height={200}
                />

                <button
                  type="button"
                  className="remove-file d-flex justify-content-center align-items-center radius-all-full bg-danger-regular-color on-primary-color z-index-2 cursor-pointer"
                  onClick={() => setCoverImage(null)}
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
                  <input type="file" accept="image/png,image/jpeg" onChange={handleCoverImage} hidden />
                </label>
              </>
            )}
          </div>
        </section>

        <section className="d-flex flex-column gap-4">
          <h3 className="txt-size-title font-weight-bold text-color">۲. تصاویر طرح</h3>

          <p className="txt-size-normal font-weight-medium secondary-text-color">
            تصاویر محیط، محصولات یا مراحل اجرای پروژه
          </p>

          <div className="gallery-upload d-flex align-items-center flex-wrap gap-4 px-12 py-6">
            {images.map((image, index) => (
              <div className="gallery-item position-relative radius-all-normal overflow-hidden" key={index}>
                <img src={image.preview} alt={image.name} className="h-100 w-100 object-cover" />

                <button
                  type="button"
                  className="remove-file d-flex justify-content-center align-items-center txt-size-title radius-all-full bg-danger-regular-color on-primary-color z-index-2 cursor-pointer"
                  onClick={() => setImages((prev) => prev.filter((_, i) => i !== index))}
                >
                  <IconX size={20} stroke={2} />
                </button>
              </div>
            ))}

            <label className="add-image bg-primary-light-color radius-all-normal d-flex flex-column align-items-center justify-content-center cursor-pointer gap-2">
              <IconPlus />
              <small className="txt-size-subtitle">افزودن تصویر</small>
              <input type="file" accept="image/png,image/jpeg" multiple onChange={handleImages} hidden />
            </label>
          </div>
        </section>

        <section className="documents-section d-flex flex-column gap-4">
          <h3 className="txt-size-title font-weight-bold">۳. مدارک و فایل‌ها</h3>

          <div className="documents-upload d-flex flex-column gap-4 px-12 py-6">
            {documents.map((doc, index) => (
              <div
                className="document-item d-flex align-items-center justify-content-space-between bg-card-color shadow-light radius-all-medium px-6 py-4"
                key={index}
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="document-icon d-flex justify-content-center align-items-center text-color bg-primary-light-color radius-all-small">
                    <IconFileDescription size={28} stroke={1.2} />
                  </div>
                  <div className="document-details justify-content-start d-flex flex-column gap-3">
                    <strong className="txt-size-normal font-weight-medium text-color">{doc.name}</strong>
                    <span className="txt-size-subtitle secondary-text-color">2.4MB</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="delete-document d-flex align-items-center justify-content-center danger-regular-color border-none"
                  onClick={() => removeDocument(index)}
                >
                  <IconTrash size={24} stroke={1.8} />
                </button>
              </div>
            ))}

            <div className="add-document d-flex align-items-center justify-content-space-between bg-primary-light-color radius-all-normal px-6 py-4">
              <div className="add-document-info d-flex flex-column gap-3">
                <strong className="txt-size-normal font-weight-medium text-color">افزودن مدرک جدید</strong>
                <span className="secondary-text-color txt-size-subtitle">PDF , DOCX , XLSX</span>
              </div>

              <label className="choose-document bg-primary-color on-primary-color radius-all-small txt-size-normal font-weight-medium px-4 py-2">
                انتخاب فایل
                <input type="file" accept=".pdf,.docx,.xlsx" multiple onChange={handleDocuments} hidden />
              </label>
            </div>
          </div>
        </section>

        <div className="documents-footer d-flex align-items-center justify-content-space-between gap-4">
          <Button type="submit" onClick={() => setStep(2)}>
            <IconArrowRight />
            مرحله قبل
          </Button>
          <Button type="submit" onClick={() => setIsOpen(true)}>
            ثبت
          </Button>
        </div>
      </div>

      <Modal
        title="افزودن عضو جدید"
        description="اطلاعات فردی که در اجرای این طرح مشارکت دارد را وارد کنید."
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="radius-all-large bg-color"
      >
        <SuccessProject />
      </Modal>
    </>
  );
}
