"use client";

import { Button, Modal } from "@/miz/themes/react";
import Link from "next/link";
import { useState } from "react";

export default function CellActions({ cellData }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="d-flex align-items-center gap-2">
        <Button onClick={() => setOpen(true)} size="sm">
          جزئیات صورت حساب
        </Button>
      </div>
      <Modal showCloseButton={false} title={"جزئیات صورت حساب"} onClose={() => setOpen(false)} isOpen={open}>
        <div className="d-flex flex-column align-items-center gap-5">
          <hr className="border-color bw-1 border-style-solid w-100" />
          <h2 className="txt-size-title title-text-color font-weight-semi-bold">توسعه گلخانه</h2>
          <ul className="d-flex flex-column w-100 gap-4">
            <li className="d-flex justify-content-space-between w-100">
              <span className="txt-size-subtitle secondary-text-color font-weight-regular">تاریخ:</span>
              <span className="txt-size-subtitle text-color">1405/01/01</span>
            </li>
            <li className="d-flex justify-content-space-between w-100">
              <span className="txt-size-subtitle secondary-text-color">نوع عملیات:</span>
              <span className="txt-size-subtitle text-color">برداشت وجه</span>
            </li>
            <li className="d-flex justify-content-space-between w-100">
              <span className="txt-size-subtitle secondary-text-color">مبلغ:</span>
              <span className="txt-size-subtitle text-color">50/000/000 تومان</span>
            </li>
            <li className="d-flex justify-content-space-between w-100">
              <span className="txt-size-subtitle secondary-text-color">تعداد سهام:</span>
              <span className="txt-size-subtitle text-color">20 سهم</span>
            </li>
          </ul>
          <div className="d-flex justify-content-space-between align-items-center w-100">
            <Link href={""}>
              <Button variant="outline">دانلود صورتحساب</Button>
            </Link>
            <Button onClick={() => setOpen(false)}>بستن</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
