import { Badge } from "@/miz/themes/react/badge/badge";

export default function AccountInformationPage(date) {
  return (
    <div className="d-flex flex-column w-100">
      <h2 className="primary-color font-weight-bold py-2 px-5 gradient-light-primary radius-all border-success-regular-color bw-3 bis-style-solid radius-all-normal txt-size-title title-text-color">اطلاعات حساب</h2>
      <div className="d-flex flex-column gap-4">
        <div className="d-flex align-items-center justify-content-space-between bw-1 bb-style-solid border-color pt-6">
          <span className="">تاریخ ثبت نام:</span>
          <span>1405/01/01</span>
        </div>
        <div className="d-flex align-items-center text-color txt-size-normal justify-content-space-between gap-2 pt-6">
          <span className="white-space-nowrap">وضعیت حساب:</span>
          <Badge variant="success">فعال</Badge>
        </div>
      </div>
    </div>
  );
}
