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
      <h2 className="primary-color font-weight-bold py-2 px-5 gradient-light-primary radius-all border-success-regular-color bw-3 bis-style-solid radius-all-normal txt-size-title title-text-color">اطلاعات شخصی</h2>
      <div dir="rtl" className="personal-information d-flex flex-column w-100 gap-8">
        <div className="d-flex flex-column gap-4">
          <div className="d-flex align-items-center justify-content-space-between gap-2">
            <p className="title-text-color font-weight-bold txt-size-normal w-35">نام و نام خانوادگی</p>
            <div className="box bw-1 border-color border-style-solid radius-all-small w-75 text-color txt-size-subtitle font-weight-regular d-flex align-items-center px-4">علی رضایی</div>
          </div>

          <ChangePhoneNumber phoneNumber={"09123456789"}/>

          <div className="d-flex align-items-center justify-content-space-between gap-2">
            <p className="title-text-color font-weight-bold txt-size-normal w-35">کدملی:</p>
            <div className="box bw-1 border-color border-style-solid radius-all-small w-75 text-color txt-size-subtitle font-weight-regular d-flex align-items-center px-4">2981399594</div>
          </div>

          <div className="d-flex align-items-center justify-content-space-between gap-2">
            <p className="title-text-color font-weight-bold txt-size-normal w-35">رمز عبور</p>
            <div className="box bw-1 border-color border-style-solid radius-all-small w-75 text-color txt-size-subtitle font-weight-regular d-flex align-items-center px-4">Ali#540</div>
          </div>

          <div className="d-flex align-items-center text-color txt-size-normal justify-content-space-between gap-2">
            <span className="white-space-nowrap title-text-color font-weight-bold txt-size-normal w-35">وضعیت احراز هویت:</span>
            <Badge variant="success">تایید شده</Badge>
          </div>
        </div>

        <div className="d-flex align-items-center justify-content-end gap-4">
          <Button type="button" onClick={() => setDoOpen(true)}>
            ویرایش اطلاعات
          </Button>

          <Modal classNameContent="max-w-50 max-w-lg-70 max-w-md-90 max-w-sm-98" isOpen={doOpen} onClose={() => setDoOpen(false)} title="ویرایش اطلاعات">
            <ProfileEditForm />
          </Modal>
        </div>
      </div>
    </div>
  );
}
