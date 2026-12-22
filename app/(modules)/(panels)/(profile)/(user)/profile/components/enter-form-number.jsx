import { Button, Input } from "@/miz/themes/react";

export default function EnterPhoneNumber({ setIsOpen }) {
  return (
    <div className="d-flex flex-column gap-6">
      <div className="d-flex flex-column w-100 gap-2">
        <label htmlFor="new-number" className="text-color">
          شماره موبایل خود را وارد کنید
        </label>
        <Input type="number" id="new-number" className="w-100" />
      </div>
      <div className="d-flex align-items-center justify-content-end gap-4">
        <Button onClick={() => setIsOpen(false)} type="button" variant="outline" className="">
          انصراف
        </Button>
        <Button type="button" className="">
          ذخیره تغییرات
        </Button>
      </div>
    </div>
  );
}
