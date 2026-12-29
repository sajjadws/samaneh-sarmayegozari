"use client";

import { Separator, Button, toast } from "@/miz/themes/react";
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
import { uploadProjectFiles } from "../actions/upload-file";
import { deleteProjectFile } from "../actions/delete-file";

export default function DocumentsProjects({ setStep }) {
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

      console.log("upload going to:");
      const res = await uploadProjectFiles(formData);
      console.log("upload has oky:", res);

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

    // بررسی مجموع حجم فایل‌های انتخاب‌شده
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
      file,
      ...(preview && { preview: URL.createObjectURL(file) }),
      uploading: true,
    }));

    if (multiple) {
      setState((prev) => [...prev, ...newFiles]);
    } else {
      setState(newFiles[0]);
    }

    try {
      const data = await uploadFiles(fieldName, files);
      const uploadedFiles = data[fieldName];

      setState((prev) => {
        const updateFile = (item, index) => {
          if (!newFiles.some((file) => file.id === item.id)) return item;

          const uploadedFile = uploadedFiles[index];

          if (item.preview?.startsWith("blob:")) {
            URL.revokeObjectURL(item.preview);
          }

          return {
            ...item,
            storageId: uploadedFile.id,
            fileName: uploadedFile.fileName,
            category: uploadedFile.category,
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
    if (!file.fileName || !file.category) return true;

    const res = await deleteProjectFile(file.category, file.fileName);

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
                  <img src={image.preview} alt={image.file.name} className="h-100 w-100 object-cover opacity-5" />
                ) : image.error ? (
                  <img src={image.preview} alt={image.file.name} className="h-100 w-100 object-cover opacity-0" />
                ) : (
                  <img src={image.preview} alt={image.file.name} className="h-100 w-100 object-cover" />
                )}

                <button
                  type="button"
                  className="remove-file d-flex justify-content-center align-items-center txt-size-title radius-all-full bg-danger-regular-color on-primary-color z-index-2 cursor-pointer"
                  // onClick={() => setImages((prev) => prev.filter((_, i) => i !== index))}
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
                    <strong className="txt-size-normal font-weight-medium text-color">{doc.file.name}</strong>
                    <span className="txt-size-subtitle secondary-text-color">2.4MB</span>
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
// "use client";

// import { Separator, Button, toast } from "@/miz/themes/react";
// import { useState } from "react";
// import Image from "next/image";
// import {
//   IconArrowRight,
//   IconFileDescription,
//   IconImageInPicture,
//   IconPlus,
//   IconTrash,
//   IconX,
// } from "@tabler/icons-react";
// import { Modal } from "@/miz/themes/react";
// import SuccessProject from "./success-project";
// import { uploadProjectFiles } from "../actions/upload-file";

// export default function DocumentsProjects({ setStep }) {
//   const [loading, setLoading] = useState(false);
//   const [isOpen, setIsOpen] = useState(false);
//   const [coverImage, setCoverImage] = useState(null);
//   const [images, setImages] = useState([]);
//   const [documents, setDocuments] = useState([]);
//   const [uploadingCount, setUploadingCount] = useState(0);
//   const MAX_FILE_SIZE = 20 * 1024 * 1024;

//   const uploadFiles = async (fieldName, files) => {
//     const formData = new FormData();

//     files.forEach((file) => {
//       formData.append(fieldName, file);
//     });

//     try {
//       setUploadingCount((prev) => prev + 1);

//       console.log("upload going to:");
//       const res = await uploadProjectFiles(formData);
//       console.log("upload has oky:", res);

//       if (!res?.ok) {
//         throw new Error(res?.message || "Upload failed");
//       }

//       return res.data;
//     } finally {
//       setUploadingCount((prev) => prev - 1);
//     }
//   };

//   const handleCoverImage = async (e) => {
//     const file = e.target.files?.[0];

//     e.target.value = "";

//     if (!file) return;

//     const id = crypto.randomUUID();

//     setCoverImage({
//       id,
//       file,
//       preview: URL.createObjectURL(file),
//       // preview: null,
//       uploading: true,
//     });

//     try {
//       const data = await uploadFiles("coverImage", [file]);

//       setCoverImage((prev) =>
//         prev?.id === id
//           ? {
//               ...prev,
//               preview: data.coverImage.fileUrl,
//               uploading: false,
//             }
//           : prev,
//       );
//     } catch (error) {
//       console.error("Cover upload failed:", error);

//       setCoverImage((prev) => (prev?.id === id ? { ...prev, uploading: false, error: true } : prev));
//     }
//   };

//   const handleImages = async (e) => {
//     const files = Array.from(e.target.files || []);

//     e.target.value = "";

//     if (!files.length) return;

//     const totalSize = files.reduce((total, file) => total + file.size, 0);

//     if (totalSize > MAX_FILE_SIZE) {
//       toast.add({
//         title: "حجم مجموع فایل ها نباید بیشتر از ۲۰ مگابایت باشد.",
//         type: "error",
//       });
//       return;
//     }

//     const newImages = files.map((file) => ({
//       id: crypto.randomUUID(),
//       file,
//       preview: URL.createObjectURL(file),
//       uploading: true,
//     }));

//     setImages((prev) => [...prev, ...newImages]);

//     try {
//       const data = await uploadFiles("images", files);
//       console.log("UPLOAD RESPONSE:", data);

//       setImages((prev) =>
//         prev.map((image) => {
//           const index = newImages.findIndex((item) => item.id === image.id);

//           if (index === -1) return image;

//           return {
//             ...image,
//             preview: data.images[index].fileUrl,
//             uploading: false,
//           };
//         }),
//       );
//     } catch (error) {
//       console.error("Images upload failed:", error);

//       setImages((prev) =>
//         prev.map((image) =>
//           newImages.some((item) => item.id === image.id) ? { ...image, uploading: false, error: true } : image,
//         ),
//       );
//     }
//   };

//   const handleDocuments = async (e) => {
//     const files = Array.from(e.target.files || []);

//     e.target.value = "";

//     if (!files.length) return;

//     const newDocuments = files.map((file) => ({
//       id: crypto.randomUUID(),
//       file,
//       uploading: true,
//     }));

//     setDocuments((prev) => [...prev, ...newDocuments]);

//     try {
//       const data = await uploadFiles("documents", files);

//       setDocuments((prev) =>
//         prev.map((doc) => {
//           const index = newDocuments.findIndex((item) => item.id === doc.id);

//           if (index === -1) return doc;

//           return {
//             ...doc,
//             fileUrl: data.documents[index].fileUrl,
//             uploading: false,
//           };
//         }),
//       );
//     } catch (error) {
//       console.error("Documents upload failed:", error);

//       setDocuments((prev) =>
//         prev.map((doc) =>
//           newDocuments.some((item) => item.id === doc.id) ? { ...doc, uploading: false, error: true } : doc,
//         ),
//       );
//     }
//   };

//   const handleSubmit = () => {
//     if (uploadingCount > 0) return;

//     const hasError = coverImage?.error || images.some((image) => image.error) || documents.some((doc) => doc.error);

//     if (hasError) return;

//     setIsOpen(true);
//   };

//   return (
//     <>
//       <div id="documents" className="bg-card-color radius-all-normal shadow-light d-flex flex-column gap-6 px-6 py-6">
//         <div className="documents-header d-flex flex-column gap-1">
//           <h2 className="txt-size-title font-weight-bold">اسناد و رسانه‌های طرح</h2>

//           <p className="txt-size-normal text-color mb-2">
//             مدارک و محتوای تصویری مرتبط با طرح سرمایه‌گذاری را بارگذاری کنید.
//           </p>

//           <Separator />
//         </div>

//         <div className="d-flex flex-column gap-4">
//           <h3 className="txt-size-title font-weight-bold">۱. تصویر شاخص طرح</h3>

//           <div className="cover-upload d-flex flex-column align-items-center justify-content-center gradient-light-primary gap-3 px-7 py-7">
//             {coverImage ? (
//               <div className="cover-preview position-relative w-100">
//                 {coverImage?.preview ? (
//                   <Image
//                     src={coverImage.preview}
//                     alt="تصویر شاخص"
//                     className="radius-all-large h-100 w-100 object-contain"
//                     width={100}
//                     height={200}
//                     unoptimized
//                   />
//                 ) : (
//                   <p>تصویر هنوز آپلود نشده است.</p>
//                 )}

//                 <button
//                   type="button"
//                   className="remove-file d-flex justify-content-center align-items-center radius-all-full bg-danger-regular-color on-primary-color z-index-2 cursor-pointer"
//                   onClick={() => {
//                     URL.revokeObjectURL(coverImage.preview);
//                   }}
//                 >
//                   <IconX size={20} stroke={2} />
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <div className="upload-icon">
//                   <IconImageInPicture />
//                 </div>
//                 <p className="txt-size-normal font-weight-medium">تصویر اصلی طرح را بارگذاری کنید.</p>
//                 <small className="txt-size-subtitle secondary-text-color">PNG , JPG</small>

//                 <label className="upload-button d-flex align-items-center justify-content-center bg-button-color button-text-color radius-all-normal txt-size-subtitle font-weight-medium cursor-pointer px-5 py-3">
//                   انتخاب تصویر
//                   <input type="file" accept="image/png,image/jpeg" onChange={handleCoverImage} hidden />
//                 </label>
//               </>
//             )}
//           </div>
//         </div>

//         <div className="d-flex flex-column gap-4">
//           <h3 className="txt-size-title font-weight-bold text-color">۲. تصاویر طرح</h3>

//           <p className="txt-size-normal font-weight-medium secondary-text-color">
//             تصاویر محیط، محصولات یا مراحل اجرای پروژه
//           </p>

//           <div className="gallery-upload d-flex align-items-center flex-wrap gap-4 px-12 py-6">
//             {images.map((image) => (
//               <div className="gallery-item position-relative radius-all-normal overflow-hidden" key={image.id}>
//                 {image.uploading ? (
//                   <img src={image.preview} alt={image.file.name} className="h-100 w-100 object-cover opacity-5" />
//                 ) : image.error ? (
//                   <img src={image.preview} alt={image.file.name} className="h-100 w-100 object-cover opacity-0" />
//                 ) : (
//                   <img src={image.preview} alt={image.file.name} className="h-100 w-100 object-cover" />
//                 )}

//                 <button
//                   type="button"
//                   className="remove-file d-flex justify-content-center align-items-center txt-size-title radius-all-full bg-danger-regular-color on-primary-color z-index-2 cursor-pointer"
//                   // onClick={() => setImages((prev) => prev.filter((_, i) => i !== index))}
//                   onClick={() => {
//                     URL.revokeObjectURL(image.preview);

//                     setImages((prev) => prev.filter((item) => item.id !== image.id));
//                   }}
//                 >
//                   <IconX size={20} stroke={2} />
//                 </button>
//               </div>
//             ))}

//             <label className="add-image gradient-light-primary radius-all-normal d-flex flex-column align-items-center justify-content-center cursor-pointer gap-2">
//               <IconPlus />
//               <small className="txt-size-subtitle">افزودن تصویر</small>
//               <input type="file" accept="image/png,image/jpeg" multiple onChange={handleImages} hidden />
//             </label>
//           </div>
//         </div>

//         <div className="documents-section d-flex flex-column gap-4">
//           <h3 className="txt-size-title font-weight-bold">۳. مدارک و فایل‌ها</h3>

//           <div className="documents-upload d-flex flex-column gap-4 px-12 py-6">
//             {documents.map((doc) => (
//               <div
//                 className="document-item d-flex align-items-center primary-border-right justify-content-space-between bg-card-color shadow-light radius-all-normal px-6 py-4"
//                 key={doc.id}
//               >
//                 <div className="d-flex align-items-center gap-3">
//                   <div className="document-icon d-flex justify-content-center align-items-center text-color bg-primary-light-color radius-all-small">
//                     <IconFileDescription size={28} stroke={1.2} />
//                   </div>
//                   <div className="document-details justify-content-start d-flex flex-column gap-3">
//                     <strong className="txt-size-normal font-weight-medium text-color">{doc.file.name}</strong>
//                     <span className="txt-size-subtitle secondary-text-color">2.4MB</span>
//                   </div>
//                 </div>
//                 <button
//                   type="button"
//                   className="delete-document d-flex align-items-center justify-content-center danger-regular-color border-none"
//                   onClick={() => setDocuments((prev) => prev.filter((item) => item.id !== doc.id))}
//                 >
//                   <IconTrash size={24} stroke={1.8} />
//                 </button>
//               </div>
//             ))}

//             <div className="add-document d-flex align-items-center justify-content-space-between gradient-light-primary primary-border-right radius-all-normal px-6 py-4">
//               <div className="add-document-info d-flex flex-column gap-3">
//                 <strong className="txt-size-normal font-weight-medium text-color">افزودن مدرک جدید</strong>
//                 <span className="secondary-text-color txt-size-subtitle">PDF , DOCX , XLSX</span>
//               </div>

//               <label className="choose-document bg-primary-color on-primary-color radius-all-small txt-size-normal font-size-sm-small font-weight-medium px-4 py-2">
//                 انتخاب فایل
//                 <input type="file" accept=".pdf,.docx,.xlsx" multiple onChange={handleDocuments} hidden />
//               </label>
//             </div>
//           </div>
//         </div>

//         <div className="documents-footer d-flex align-items-center justify-content-space-between gap-4">
//           <Button type="submit" onClick={() => setStep(2)}>
//             <IconArrowRight />
//             مرحله قبل
//           </Button>
//           {/* <Button type="submit" onClick={() => setIsOpen(true)}>
//             ثبت
//           </Button> */}
//           <Button type="button" onClick={handleSubmit} disabled={loading}>
//             {loading ? "در حال آپلود..." : "ثبت"}
//           </Button>
//         </div>
//       </div>

//       <Modal
//         classNameContent={"max-w-80 max-w-lg-70 max-w-md-90 max-w-sm-98"}
//         isOpen={isOpen}
//         onClose={() => setIsOpen(false)}
//         title={" "}
//         className="modal-success"
//       >
//         <SuccessProject />
//       </Modal>
//     </>
//   );
// }
