"use client";

import { IconFileDescription, IconFileDescriptionFilled, IconFileDownload, IconTrash } from "@tabler/icons-react";
import { useState } from "react";

export default function Documents() {
  const [documents, setDocuments] = useState([]);
  const [images, setImages] = useState([]);

  const handleDocuments = (e) => {
    const files = Array.from(e.target.files);
    setDocuments((prev) => [...prev, ...files]);
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
  };
  return (
    <div className="d-flex flex-column shadow-light radius-all-normal bg-card-color gap-3 p-5">
      <h3 className="txt-size-title title-text-color font-weight-semi-bold gradient-light-primary radius-all-normal primary-border-right px-3 py-3">
        اسناد و تصاویر
      </h3>
      <div className="d-flex flex-column gap-4">
        <div className="d-flex flex-column gap-4">
          {documents.map((doc, index) => (
            <div
              className="document-item d-flex align-items-center primary-border-right justify-content-space-between bg-card-color shadow-light flex-sm-column radius-all-normal px-4 py-2"
              key={index}
            >
              <div className="d-flex align-items-center flex-sm-column justify-content-sm-center gap-3">
                <div className="document-icon d-flex justify-content-center align-items-center text-color bg-primary-light-color radius-all-small">
                  <IconFileDescription size={28} stroke={1.2} />
                </div>
                <div className="document-details justify-content-start d-flex flex-column gap-2">
                  <strong className="txt-size-normal font-weight-medium text-color txt-align-sm-center">
                    {doc.name}
                  </strong>
                  <span className="txt-size-subtitle secondary-text-color txt-align-sm-center">2.4MB</span>
                </div>
              </div>
              <button
                type="button"
                className="delete-document d-flex align-items-center justify-content-center danger-regular-color border-none"
              >
                <IconTrash size={24} stroke={1.8} />
              </button>
            </div>
          ))}

          <div className="add-document d-flex align-items-center justify-content-space-between gradient-light-primary primary-border-right radius-all-normal px-4 py-2">
            <div className="d-flex align-items-center gap-3">
              <div className="wrapper-icon-count bg-primary-light-color radius-all-small text-color d-flex justify-content-center align-items-center">
                <IconFileDescription stroke={1.4} size={25} />
              </div>
              <div className="d-flex flex-column gap-1">
                <strong className="txt-size-normal font-weight-medium text-color">مستندات طرح</strong>
                <span className="secondary-text-color txt-size-subtitle">دریافت فایل</span>
              </div>
            </div>

            <label className="text-color">
              <IconFileDownload stroke={1.2} size={24} />
              <input type="file" accept=".pdf,.docx,.xlsx" multiple onChange={handleDocuments} hidden />
            </label>
          </div>
        </div>
        <div className="d-flex flex-column gap-4">
          {images.map((doc, index) => (
            <div
              className="document-item d-flex align-items-center primary-border-right justify-content-space-between bg-card-color shadow-light radius-all-normal px-4 py-2"
              key={index}
            >
              <div className="d-flex align-items-center gap-3">
                <div className="document-icon d-flex justify-content-center align-items-center text-color bg-primary-light-color radius-all-small">
                  <IconFileDescription size={28} stroke={1.2} />
                </div>
                <div className="document-details justify-content-start d-flex flex-column gap-2">
                  <strong className="txt-size-normal font-weight-medium text-color">{doc.name}</strong>
                  <span className="txt-size-subtitle secondary-text-color">2.4MB</span>
                </div>
              </div>
              <button
                type="button"
                className="delete-document d-flex align-items-center justify-content-center danger-regular-color border-none"
              >
                <IconTrash size={24} stroke={1.8} />
              </button>
            </div>
          ))}

          <div className="add-document d-flex align-items-center justify-content-space-between gradient-light-primary primary-border-right radius-all-normal px-4 py-2">
            <div className="d-flex align-items-center gap-3">
              <div className="wrapper-icon-count bg-primary-light-color radius-all-small text-color d-flex justify-content-center align-items-center">
                <IconFileDescription stroke={1.4} size={25} />
              </div>
              <div className="d-flex flex-column gap-1">
                <strong className="txt-size-normal font-weight-medium text-color">مجوز فعالیت</strong>
                <span className="secondary-text-color txt-size-subtitle">دریافت فایل</span>
              </div>
            </div>

            <label className="text-color">
              <IconFileDownload stroke={1.2} size={24} />
              <input type="file" accept=".pdf,.docx,.xlsx" multiple onChange={handleImages} hidden />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
