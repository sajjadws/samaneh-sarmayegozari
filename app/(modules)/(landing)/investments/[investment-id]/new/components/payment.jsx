"use client";

import { Button, Modal } from "@/miz/themes/react";
import { IconWallet } from "@tabler/icons-react";
import Image from "next/image";
import { PaymentModalSuccessful } from "./modal-successful";
import { useState } from "react";
import { formatNumber } from "@/lib/helpers/format-number";

export default function Payment({ amount, shares, onConfirm, loading }) {
  const [open, setOpen] = useState(false);

  const handlePayment = async () => {
    const result = await onConfirm();

    if (result?.ok) {
      setOpen(true);
    }
  };

  return (
    <>
      <section className="section align-items-start bg-color gap-9">
        <h1 className="txt-size-high-title primary-color font-weight-bold">مرحله دوم) پیش نمایش و پرداخت</h1>
        <div className="d-flex align-items-center justify-content-space-between bg-white-color shadow-light radius-all-small w-100 px-10 py-5">
          <div className="w-100">
            <ul className="w-72">
              <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
                <span className="txt-size-title secondary-text-color font-weight-semi-bold">عنوان طرح</span>
                <span className="txt-size-title primary-color font-weight-semi-bold">توسعه مجموعه مسکونی</span>
              </li>
              <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
                <span className="txt-size-title secondary-text-color font-weight-semi-bold">مبلغ سرمایه گذاری شده</span>
                <span className="txt-size-title primary-color font-weight-semi-bold">{formatNumber(amount)} تومان</span>
              </li>
              <li className="d-flex justify-content-space-between align-items-center w-100 p-8">
                <span className="txt-size-title secondary-text-color font-weight-semi-bold">تعداد سهم</span>
                <span className="txt-size-title primary-color font-weight-semi-bold">{formatNumber(shares)} سهم</span>
              </li>
            </ul>
          </div>
          <Image
            className="h-fit-content aspect-ratio-2x1 radius-all-normal w-50 object-cover"
            src="/media/images/images (1) 1.png"
            alt="project image"
            width={128}
            height={108}
          />
        </div>
      </section>
      <section className="section align-items-start bg-color gap-9">
        <div className="bg-white-color shadow-light radius-all-normal container w-100 gap-6 p-5">
          <p className="primary-color txt-size-high-title font-weight-bold">روش پرداخت</p>
          <div className="d-flex align-items-center radius-all-small w-100 gap-6 px-8 py-5">
            <div className="d-flex align-items-center border-color bw-1 border-style-solid radius-all-small w-50 gap-6 p-5">
              <div className="bg-primary-light-color radius-all-full aspect-ratio-1x1 h-fit-content overflow-hidden p-4">
                <IconWallet size={24} />
              </div>
              <div className="d-flex flex-column gap-1">
                <p className="primary-color txt-size-title font-weight-semi-bold">کیف پول</p>
                <p className="secondary-text-color txt-size-normal">پرداخت از طریق موجودی کیف پول</p>
              </div>
            </div>
            <div className="d-flex align-items-center bg-disabled-light-color border-color bw-1 border-style-solid radius-all-small w-50 gap-6 p-5">
              <div className="bg-disabled-regular-color disabled-dark-color radius-all-full aspect-ratio-1x1 h-fit-content overflow-hidden p-4">
                <IconWallet size={24} />
              </div>
              <div className="d-flex flex-column gap-1">
                <p className="disabled-regular-color txt-size-title font-weight-semi-bold">کیف پول</p>
                <p className="disabled-regular-color txt-size-normal">پرداخت از طریق موجودی کیف پول</p>
              </div>
            </div>
          </div>
          <Button onClick={handlePayment} disabled={loading} className="w-100">
            {loading ? "در حال پردازش..." : "پرداخت و ثبت سرمایه گذاری"}
          </Button>
        </div>
      </section>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        {true ? <PaymentModalSuccessful /> : <PaymentModalFailed />}
      </Modal>
    </>
  );
}
