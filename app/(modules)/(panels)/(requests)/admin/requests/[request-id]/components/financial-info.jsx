import { Separator } from "@/miz/themes/react";

export default function FinancialInfo() {
  return (
    <div className="shadow-light radius-all-normal bg-card-color d-flex flex-column gap-5 p-5">
      <div className="d-flex flex-column gap-2">
        <p className="txt-size-title font-weight-semi-bold text-color">اطلاعات مالی</p>
        <Separator />
      </div>
      <div className="d-flex flex-column gap-6">
        <div className="d-flex align-items-center justify-content-space-between">
          <p className="secondary-text-color txt-size-normal font-weight-semi-bold">موجودی کیف پول:</p>
          <p className="txt-size-normal font-weight-semi-bold text-color">31/000/000 تومان</p>
        </div>
        <div className="d-flex align-items-center justify-content-space-between">
          <p className="secondary-text-color txt-size-normal font-weight-semi-bold">مبلغ درخواستی:</p>
          <p className="txt-size-normal font-weight-semi-bold text-color">5/000/000 تومان</p>
        </div>
      </div>
    </div>
  );
}
