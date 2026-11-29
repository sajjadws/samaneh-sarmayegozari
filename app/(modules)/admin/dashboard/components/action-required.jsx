import { IconCoins } from "@tabler/icons-react";
import "./action-required.scss";

export default function ActionRequired() {
  return (
    <div className="bg-section-color radius-all-normal d-flex flex-column shadow-light w-40 gap-5 p-5">
      <span className="font-weight-medium txt-size-normal text-color">موارد نیازمند اقدام</span>
      <div>
        <div className="d-flex justify-content-space-between align-items-center">
          <div className="d-flex gap-2">
            <div className="box-icon bg-primary-light-color radius-all-normal d-flex justify-content-center align-items-center primary-color p-1">
              <IconCoins />
            </div>
            <span className="txt-size-subtitle">درخواست‌های تامین مالی جدید</span>
          </div>
          <div className="d-flex gap-4">
            <div className="wrapper-count radius-all-full d-flex justify-content-center align-items-center bg-danger-light-color danger-regular-color txt-size-small">
              2
            </div>
            <IconCoins />
          </div>
        </div>
        <div className="d-flex justify-content-space-between align-items-center">
          <div className="d-flex gap-2">
            <div className="box-icon bg-primary-light-color radius-all-normal d-flex justify-content-center align-items-center primary-color p-1">
              <IconCoins />
            </div>
            <span className="txt-size-subtitle">طرح‌های در انتظار بررسی</span>
          </div>
          <div className="d-flex gap-4">
            <div className="wrapper-count radius-all-full d-flex justify-content-center align-items-center bg-danger-light-color danger-regular-color txt-size-small">
              5
            </div>
            <IconCoins />
          </div>
        </div>
        <div className="d-flex justify-content-space-between align-items-center">
          <div className="d-flex gap-2">
            <div className="box-icon bg-primary-light-color radius-all-normal d-flex justify-content-center align-items-center primary-color p-1">
              <IconCoins />
            </div>
            <span className="txt-size-subtitle">تیکت های باز</span>
          </div>
          <div className="d-flex gap-4">
            <div className="wrapper-count radius-all-full d-flex justify-content-center align-items-center bg-danger-light-color danger-regular-color txt-size-small">
              8
            </div>
            <IconCoins />
          </div>
        </div>
        <div className="d-flex justify-content-space-between align-items-center">
          <div className="d-flex gap-2">
            <div className="box-icon bg-primary-light-color radius-all-normal d-flex justify-content-center align-items-center primary-color p-1">
              <IconCoins />
            </div>
            <span className="txt-size-subtitle">تراکنش های در انتظار بررسی</span>
          </div>
          <div className="d-flex gap-4">
            <div className="wrapper-count radius-all-full d-flex justify-content-center align-items-center bg-danger-light-color danger-regular-color txt-size-small">
              1
            </div>
            <IconCoins />
          </div>
        </div>
      </div>
    </div>
  );
}
