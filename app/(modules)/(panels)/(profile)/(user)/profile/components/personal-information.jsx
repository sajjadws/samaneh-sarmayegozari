"use client";

import { Button } from "@/miz/themes/react/button/button";
import { Badge } from "@/miz/themes/react/badge/badge";
import { useState } from "react";
import { Modal } from "@/miz/themes/react/modal/modal";
import ProfileEditForm from "./profile-edit-form";
import ChangePhoneNumber from "./change-phone-number";

export default function PersonalInFormation() {
  const [doOpen, setDoOpen] = useState(false);

  return (
    <div className="d-flex flex-column w-100 gap-4">
      <h2 className="primary-color font-weight-bold title-text-color">اطلاعات شخصی</h2>
      <div dir="rtl" className="personal-information d-flex flex-column w-100 gap-8">
        <div className="d-flex flex-column gap-4">
          <div className="d-flex align-items-center justify-content-space-between gap-2">
            <p className="title-text-color font-weight-bold txt-size-normal w-35">نام و نام خانوادگی</p>
            <div className="box bw-1 border-color border-style-solid radius-all-small w-75"></div>
          </div>

          <ChangePhoneNumber />

          <div className="d-flex align-items-center justify-content-space-between gap-2">
            <p className="title-text-color font-weight-bold txt-size-normal w-35">کدملی:</p>
            <div className="box bw-1 border-color border-style-solid radius-all-small w-75"></div>
          </div>

          <div className="d-flex align-items-center justify-content-space-between gap-2">
            <p className="title-text-color font-weight-bold txt-size-normal w-35">رمز عبور</p>

            <div className="box bw-1 border-color border-style-solid radius-all-small w-75"></div>
          </div>

          <div className="d-flex align-items-center text-color txt-size-normal justify-content-space-between gap-2">
            <span className="white-space-nowrap">وضعیت احراز هویت:</span>
            <Badge variant="success">تایید شده</Badge>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-end gap-4">
          <Button type="button" className="" onClick={() => setDoOpen(true)}>
            ویرایش اطلاعات
          </Button>

          <Modal isOpen={doOpen} onClose={() => setDoOpen(false)} title=" ">
            <ProfileEditForm />
          </Modal>
        </div>
      </div>
    </div>
  );
}
