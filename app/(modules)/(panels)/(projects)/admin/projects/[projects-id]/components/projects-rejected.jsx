import { Button, Separator, Textarea } from "@/miz/themes/react";

export default function ProjectsRejected() {
  return (
    <div className="d-flex flex-column gap-2">
      <Separator />
      <div className="d-flex flex-column gap-2">
        <p className="txt-size-subtitle text-color">
          دلیل رد طرح <span className="danger-regular-color">*</span>
        </p>
        <Textarea placeholder="دلیل رد طرح رابرای تیم مجری بنویسید." />
        <div className="d-flex align-items-center justify-content-end gap-2">
          <Button variant="default">تایید و ارسال</Button>
          <Button variant="outline">انصراف</Button>
        </div>
      </div>
    </div>
  );
}
