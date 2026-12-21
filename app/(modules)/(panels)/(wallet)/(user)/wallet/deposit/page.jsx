"use client";

import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  PageHeader,
  toast,
} from "@/miz/themes/react";
import { IconAlertCircle, IconCheck, IconCloudUpload, IconCopy, IconCreditCard } from "@tabler/icons-react";
import Image from "next/image";
import "@/sass/pages/_wallet-deposit.scss";
import { useState } from "react";

export default function UserWalletDeposit() {
  const userExampleCartNumber = "6037-****-****-4933";

  const [isCopy, setIsCopy] = useState(false);

  function handelCopyCartNumber(newClip) {
    navigator.clipboard.writeText(newClip).then(
      () => {
        const showCopied = toast.add({
          title: "شماره کارت کپی شده.",
          timeout: 3000,
        });
        setIsCopy(true);
      },
      () => {
        const showFailedCopied = toast.add({
          title: "شماره کارت کپی شده.",
          timeout: 3000,
        });
        setIsCopy(false);
      },
    );
  }

  return (
    <>
      <PageHeader
        className="mb-8"
        title="افزایش موجودی کیف  پول"
        description="برای افزایش موجودی کیف پول، ابتدا وجه را کارت به کارت کرده سپس رسید آن را بارگذاری کنید."
      />
      <div className="bg-card-color flex-md-column primary-border-right primary-border-left d-flex justify-content-space-between align-items-center radius-all-large mb-5 px-5 py-2">
        <div className="d-flex flex-column w-lg-100 w-50 gap-4">
          <div className="d-flex flex-column border-color bw-2 bb-style-solid gap-1">
            <p className="primary-color txt-size-title font-weight-semi-bold">اطلاعات کارت مقصد</p>
            <p className="secondary-text-color txt-size-normal font-weight-medium mb-5">
              جهت واریز وجه از طریق کارت به کارت، مبلغ مورد نظر را به شماره کارت زیر واریز نمایید.
            </p>
          </div>
          <div className="d-flex flex-lg-column">
            <div className="d-flex flex-column w-lg-100 w-70 gap-2">
              <p className="secondary-text-color txt-size-subtitle">شماره کارت:</p>
              <div className="d-flex align-items-center gap-6">
                <span className="text-color txt-size-normal ltr font-weight-medium">{userExampleCartNumber}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handelCopyCartNumber(userExampleCartNumber)}
                  className="bg-on-primary-color primary-color d-flex align-items-center txt-size-small radius-all-full bw-1 border-primary-color border-style-solid cursor-pointer gap-1 px-2 py-1"
                >
                  {isCopy ? <IconCheck size={16} /> : <IconCopy size={16} />}
                  <span>کپی کردن</span>
                </Button>
              </div>
            </div>
            <div className="d-flex flex-column w-lg-100 flex-lg-row w-lg-100 w-50 gap-2">
              <p className="secondary-text-color txt-size-subtitle">نام صاحب کارت:</p>
              <span className="text-color txt-size-normal font-weight-medium">علی شفیعی</span>
            </div>
          </div>
        </div>
        <Image alt="cartbank" width={202} height={149} src="/media/images/image-1.png" />
      </div>
      <div className="d-flex flex-lg-column gap-4">
        <div className="d-flex flex-column gap-5">
          <div className="radius-all-normal bg-card-color primary-border-right shadow-light h-100 p-5">
            <div className="">
              <p className="text-color txt-size-normal font-weight-medium">راهنمای افزایش موجودی</p>
              <hr className="border-color border-style-solid my-2" />
            </div>
            <div className="h-100 p-5">
              <div className="d-flex justify-content-start align-items-center h-80 gap-3">
                <ul className="d-flex flex-column align-items-center justify-content-space-between position-relative divider-column h-100 gap-4">
                  <li className="d-flex align-items-center w-100 gap-3">
                    <span className="divider-step position-absolute z-index-1 top-0 h-100"></span>
                    <div className="position-relative z-index-3 d-flex align-items-center justify-content-center aspect-ratio-1x1 radius-all-full on-primary-color bg-primary-color overflow-hidden p-3">
                      <span className="position-absolute">1</span>
                    </div>
                    <div className="bg-primary-light-color radius-all-full aspect-ratio-1x1 d-flex justify-content-center align-items-center p-2">
                      <IconCreditCard size={20} />
                    </div>
                    <p className="txt-size-subtitle text-color">مبلغ مورد نظر را به شماره کارت بالا واریز کنید.</p>
                  </li>
                  <li className="d-flex align-items-center w-100 gap-3">
                    <div className="position-relative z-index-3 d-flex align-items-center justify-content-center aspect-ratio-1x1 radius-all-full on-primary-color bg-primary-color overflow-hidden p-3">
                      <span className="position-absolute">2</span>
                    </div>
                    <div className="bg-primary-light-color radius-all-full aspect-ratio-1x1 d-flex justify-content-center align-items-center p-2">
                      <IconCloudUpload size={20} stroke={2} />
                    </div>
                    <p className="txt-size-subtitle text-color">تصویر رسید پرداخت را بارگذاری کنید.</p>
                  </li>
                  <li className="d-flex align-items-center w-100 gap-3">
                    <div className="position-relative z-index-3 d-flex align-items-center justify-content-center aspect-ratio-1x1 radius-all-full on-primary-color bg-primary-color overflow-hidden p-3">
                      <span className="position-absolute">3</span>
                    </div>
                    <div className="bg-primary-light-color radius-all-full aspect-ratio-1x1 d-flex justify-content-center align-items-center p-2">
                      <IconCheck size={20} />
                    </div>
                    <p className="txt-size-subtitle text-color">درخواست شما پس از بررسی، تایید خواهد شد.</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="d-flex flex-column shadow-light radius-all-normal bg-primary-light-color primary-border-right h-30 gap-2 px-5 py-3">
            <div className="d-flex align-items-center primary-color gap-2">
              <IconAlertCircle stroke={2} />
              <p className="txt-size-normal title-text-color">توجه داشته باشید</p>
            </div>
            <p className="txt-size-subtitle text-color">
              تا زمان تایید رسید پرداختی شما، مبلغ به کیف پول شما اضافه نخواهد شد.
            </p>
          </div>
        </div>
        <div className="d-flex flex-column bg-card-color radius-all-large shadow-light grow-1 gap-5 p-5">
          <p className="txt-size-normal text-color font-weight-medium">بارگذاری رسید پرداخت</p>
          <Empty className="bw-2 border-color border-style-dashed radius-all-large gradient-light-primary">
            <EmptyHeader>
              <EmptyMedia>
                <IconCloudUpload size={24} stroke={2} />
              </EmptyMedia>
              <EmptyTitle className="txt-size-normal">تصویر رسید کارت را بارگذاری کنید.</EmptyTitle>
              <EmptyDescription>فرمت های مجاز: PNG , JPG | حداکثر حجم: 5مگابایت</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button>بارگذاری تصویر</Button>
            </EmptyContent>
          </Empty>
          <Button className="w-100">ثبت درخواست</Button>
        </div>
      </div>
    </>
  );
}
