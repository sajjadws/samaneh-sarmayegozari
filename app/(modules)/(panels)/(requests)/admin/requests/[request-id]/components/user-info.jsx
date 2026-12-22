import { Separator } from "@/miz/themes/react";

export default function UserInfo() {
  return (
    <div className="shadow-light radius-all-normal bg-card-color d-flex flex-column gap-5 p-5">
      <div className="d-flex flex-column gap-2">
        <p className="txt-size-title font-weight-semi-bold text-color">اطلاعات کاربر</p>
        <Separator />
      </div>
      <div className="d-flex flex-column gap-6">
        <div className="d-flex align-items-center justify-content-space-between">
          <p className="secondary-text-color txt-size-normal font-weight-semi-bold">نوع درخواست:</p>
          <p className="txt-size-normal font-weight-semi-bold danger-regular-color">تسویه حساب</p>
        </div>
        <div className="d-flex align-items-center justify-content-space-between">
          <p className="secondary-text-color txt-size-normal font-weight-semi-bold">نام کاربر:</p>
          <p className="txt-size-normal font-weight-semi-bold text-color">علی رضایی</p>
        </div>
        <div className="d-flex align-items-center justify-content-space-between">
          <p className="secondary-text-color txt-size-normal font-weight-semi-bold">تاریخ :</p>
          <p className="txt-size-normal font-weight-semi-bold text-color">1405/01/01</p>
        </div>
      </div>
    </div>
  );
}
