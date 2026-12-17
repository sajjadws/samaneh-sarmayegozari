"use client";

import { useState } from "react";
import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "@/miz/themes/react/modal/modal";
import FormCreateStaff from "./form-create-staff";
import { IconPlus } from "@tabler/icons-react";

export default function CraeteStaff() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button variant="default" onClick={() => setIsOpen(true)}>
        کارمند جدید
        <IconPlus />
      </Button>

      <Modal
        title="افزودن کارمند جدید"
        description={`اطلاعات کارمند را وارد کرده و نقش و سطح دسترسی موردنظر را مشخص کنید.`}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="radius-all-large bg-color"
      >
        <FormCreateStaff />
      </Modal>
    </div>
  );
}
