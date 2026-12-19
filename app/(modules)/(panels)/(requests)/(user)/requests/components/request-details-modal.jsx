import { Badge, Separator } from "@/miz/themes/react";

function RequestInfo({}) {
  return (
    <div className="d-flex flex-column w-100 gap-4 p-4">
      <Separator />
      <h3 className="title-text-color txt-size-normal font-weight-medium">اطلاعات درخواست</h3>

      <div className="d-flex flex-column gap-4">
        <div className="d-flex align-items-center justify-content-space-between">
          <span className="secondary-text-color txt-size-subtitle">نوع درخواست:</span>
          <span className="text-color txt-size-subtitle">افزایش موجودی</span>
        </div>

        <div className="d-flex align-items-center justify-content-space-between">
          <span className="secondary-text-color txt-size-subtitle">مبلغ درخواست:</span>
          <span className="text-color txt-size-subtitle">
            <span>50/000/000 تومان</span> تومان
          </span>
        </div>

        <div className="d-flex align-items-center justify-content-space-between">
          <span className="secondary-text-color txt-size-subtitle">تاریخ ثبت:</span>
          <span className="text-color txt-size-subtitle">1405/01/01</span>
        </div>

        <div className="d-flex align-items-center justify-content-space-between">
          <span className="secondary-text-color txt-size-subtitle">وضعیت:</span>
          <Badge variant="warning">درحال بررسی</Badge>
        </div>
      </div>
    </div>
  );
}

export default RequestInfo;
