import { Button, Separator, Textarea } from "@/miz/themes/react";

export default function RequestRejected() {
  return (
    <div className="d-flex flex-column gap-2">
      <Separator />
      <div className="d-flex flex-column gap-2">
        <p className="txt-size-subtitle text-color">
          دلیل رد درخواست <span className="danger-regular-color">*</span>
        </p>
        <Textarea placeholder="دلیل رد درخواست را بنویسید." />
        <div className="d-flex align-items-center justify-content-end gap-2">
          <Button variant="default">تایید و ارسال</Button>
          <Button variant="outline">انصراف</Button>
        </div>
      </div>
    </div>
  );
}
