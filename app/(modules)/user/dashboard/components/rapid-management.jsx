import { ArrowLeftIcon } from "lucide-react";
import "./rapid-management.scss";

export default function RapidManagementComponents() {
  return (
    <div className="bg-section-color radius-all-normal d-flex flex-column shadow-light w-30 gap-5 p-5">
      <span className="font-weight-medium txt-size-normal text-color">مدیریت سریع</span>
      <div className="d-flex flex-column gap-5">
        <div className="d-flex justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-icon-manegement radius-all-small bg-information-light-color information-dark-color"></div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت طرح ها</span>
              <span className="txt-size-small secondary-text-color">بررسی و تایید طرح ها</span>
            </div>
          </div>
          <ArrowLeftIcon />
        </div>
        <div className="d-flex justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-icon-manegement radius-all-small bg-information-light-color information-dark-color"></div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت کاربران</span>
              <span className="txt-size-small secondary-text-color">مشاهده و ویرایش کابران</span>
            </div>
          </div>
          <ArrowLeftIcon />
        </div>
        <div className="d-flex justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-icon-manegement radius-all-small bg-information-light-color information-dark-color"></div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت مالی</span>
              <span className="txt-size-small secondary-text-color">پرداخت سود، عودت و وجه</span>
            </div>
          </div>
          <ArrowLeftIcon />
        </div>
        <div className="d-flex justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-icon-manegement radius-all-small bg-information-light-color information-dark-color"></div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت تیکت ها</span>
              <span className="txt-size-small secondary-text-color">پاسخ به درخواست ها</span>
            </div>
          </div>
          <ArrowLeftIcon />
        </div>
        <div className="d-flex justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-icon-manegement radius-all-small bg-information-light-color information-dark-color"></div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">گزارش گیری</span>
              <span className="txt-size-small secondary-text-color">دریافت گزارش های سامانه</span>
            </div>
          </div>
          <ArrowLeftIcon />
        </div>
        <div className="d-flex justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-icon-manegement radius-all-small bg-information-light-color information-dark-color"></div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت لاگ نگاری</span>
              <span className="txt-size-small secondary-text-color">مشاهده لاگ های فعالیت</span>
            </div>
          </div>
          <ArrowLeftIcon />
        </div>
      </div>
    </div>
  );
}
