"use client";

import { Input } from "@/miz/themes/react/input/input";
import { Button } from "@/miz/themes/react/button/button";
import { IconPhotoPlus } from "@tabler/icons-react";

export default function EditBankNumber() {
  return (
    <div dir="rtl" className="d-flex flex-column w-100 gap-8">
      <div className="d-flex flex-column gap-5">
        <div className="d-flex flex-column gap-2">
          <label>نام بانک</label>
          <Input type="text" className="w-100" />
        </div>

        <div className="d-flex flex-column gap-2">
          <label>شماره حساب</label>
          <Input type="number" className="w-100" />
        </div>

        <div className="d-flex flex-column gap-2">
          <label>شماره شبا</label>
          <Input type="number" className="w-100" />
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
