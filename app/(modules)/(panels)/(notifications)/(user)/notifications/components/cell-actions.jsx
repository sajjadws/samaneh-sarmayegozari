"use client";

import { Modal } from "@/miz/themes/react";
import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";
import { useState } from "react";

export default function CellActions() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Link href="">
        <Button
          onClick={() => setOpen(true)}
          size="sm"
          variant="default"
          className="txt-size-small radius-all-small px-2 py-2"
        >
          مشاهده جزئیات
        </Button>
      </Link>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={"طرح جدید ثبت شد."}>
        <div className="d-flex flex-column gap-4">
          <p className="txt-size-subtitle">سرمایه گذاری شما در طرح “ توسعه نیروگاه خورشیدی “ ثبت شد.</p>
          <p className="txt-size-small secondary-text-color d-flex justify-content-end w-100">
            <span>1405/01/01</span>-<span>14:30</span>
          </p>
        </div>
      </Modal>
    </>
  );
}
