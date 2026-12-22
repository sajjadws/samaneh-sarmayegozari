import { Button, Input } from "@/miz/themes/react";

export default function VerifyCode({ setIsOpen }) {
  return (
    <div className="d-flex flex-column gap-6">
      <div className="d-flex flex-column w-100 gap-2">
        <label htmlFor="new-number" className="text-color">
          کد تایید ارسال شده به شماره 09123456789 را وارد کنید.{" "}
        </label>
        <Input type="number" id="new-number" className="w-100" />
      </div>
      <div className="d-flex justify-content-end gap-4">
        <Button onClick={() => setIsOpen(false)} type="button" variant="outline" className="">
          انصراف
        </Button>
        <Button type="button" className="">
          ثبت شماره جدید
        </Button>
      </div>
    </div>
  );
}
