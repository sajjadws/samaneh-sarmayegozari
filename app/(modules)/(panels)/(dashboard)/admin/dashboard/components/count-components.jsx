import "./count-components.scss";
import { IconUsersGroup, IconCoins, IconClipboardCheck, IconUsers } from "@tabler/icons-react";

export default function CountComponents() {
  return (
    <div className="d-grid grid-4 grid-lg-2 grid-sm-1 bg-color w-100 gap-4">
      <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-100 px-4">
        <div className="d-flex flex-column">
          <span className="secondary-text-color txt-size-small font-weight-regular">تعداد کاربران</span>
          <span className="txt-size-title font-weight-semi-bold">260 نفر</span>
        </div>
        <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-small bg-danger-light-color danger-dark-color">
          <IconUsers size={28} stroke={1.2} />
        </div>
      </div>
      <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-100 px-4">
        <div className="d-flex flex-column">
          <span className="secondary-text-color txt-size-small font-weight-regular">مجموع تامین مالی</span>
          <span className="txt-size-title font-weight-semi-bold">12300000 </span>
        </div>
        <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-small bg-success-light-color danger-dark-color">
          <IconClipboardCheck size={28} stroke={1.2} />
        </div>
      </div>
      <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-100 px-4">
        <div className="d-flex flex-column">
          <span className="secondary-text-color txt-size-small font-weight-regular">مجموع سرمایه گذاری</span>
          <span className="txt-size-title font-weight-semi-bold">260 </span>
        </div>
        <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-small bg-information-light-color information-dark-color">
          <IconCoins size={28} stroke={1.2} />
        </div>
      </div>
      <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-100 px-4">
        <div className="d-flex flex-column">
          <span className="secondary-text-color txt-size-small font-weight-regular">تعداد کاربران فعال</span>
          <span className="txt-size-title font-weight-semi-bold">130 کاربر</span>
        </div>
        <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-small bg-primary-light-color primary-dark-color">
          <IconUsersGroup size={28} stroke={1.2} />
        </div>
      </div>
    </div>
  );
}
