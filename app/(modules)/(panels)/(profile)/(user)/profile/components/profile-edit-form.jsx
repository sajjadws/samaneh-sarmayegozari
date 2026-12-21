"use client";

import { Input } from "@/miz/themes/react/input/input";
import { Button } from "@/miz/themes/react/button/button";
import { IconPhotoPlus } from "@tabler/icons-react";

export default function ProfileEditForm() {
  return (
    <div className="d-flex flex-column w-100 gap-8">
      <div className="d-flex gap-14 flex-lg-column gap-lg-8">
        <div className="d-flex align-items-center flex-column gap-3">
          <div className="d-flex align-items-center cursor-pointer justify-content-center border-success-regular-color bw-1 border-style-solid bg-primary-light-color radius-all-full p-12">
            <IconPhotoPlus size={50} stroke={1.5} />
          </div>

          <span className="title-text-color txt-size-subtitle">ویرایش تصویر پروفایل</span>
        </div>

        <div className="d-flex flex-column gap-5 w-100">
          <div className="d-flex flex-column gap-2">
            <label>نام و نام خانوادگی</label>
            <Input type="text" className="w-100" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label>کدملی</label>
            <Input type="text" className="w-100" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label>رمز عبور</label>
            <Input type="password" className="w-100" />
          </div>

          <div className="d-flex flex-column gap-2">
            <label>تکرار رمز عبور</label>
            <Input type="password" className="w-100" />
          </div>
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-end gap-4">
        <Button type="button" variant="outline" className="">
          انصراف
        </Button>

        <Button type="button" className="">
          ذخیره تغییرات
        </Button>
      </div>
    </div>
  );
}
