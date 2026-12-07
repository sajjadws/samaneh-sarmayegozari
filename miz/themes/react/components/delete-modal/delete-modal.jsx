"use client";

import { useState } from "react";
import { IconTrash } from "@tabler/icons-react";

import Modal from "../modal/modal";

export default function DeleteModal({
  deleteFunction,
  id,
  title,
  open,
  close,
  hasContent = false,
  showCloseButton = false,
  showHeader = false,
}) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);
      await deleteFunction(id);
      onOpenChange(false);
    } catch (error) {
      console.error("خطا در حذف:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={close}
      showHeader={showHeader}
      showCloseButton={showCloseButton}
      hasContent={hasContent}
    >
      <div className="delete-modal" dir="rtl">
        <div className="delete-icon">
          <IconTrash size={42} stroke={1.7} />
        </div>

        <h2 className="delete-title">حذف {title}؟</h2>

        <p className="delete-description">آیا از حذف {title} اطمینان دارید؟ این عملیات قابل بازگشت نیست.</p>

        <div className="delete-actions">
          <button type="button" className="delete-cancel-btn" onClick={() => close(false)} disabled={loading}>
            انصراف
          </button>

          <button type="button" className="delete-submit-btn" onClick={handleDelete} disabled={loading}>
            {loading ? <PublicLoader /> : "حذف"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
