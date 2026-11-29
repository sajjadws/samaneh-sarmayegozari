import "./count-components.scss";
import { IconUsersGroup, IconCoins, IconClipboardCheck, IconUsers } from "@tabler/icons-react";

export default function CountComponents() {
  return (
    <div className="d-flex align-items-center bg-color w-100 gap-4">
      <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-25 px-4">
        <div className="d-flex flex-column">
          <span className="secondary-text-color txt-size-small font-weight-regular">تعداد کاربران</span>
          <sapn className="txt-size-title font-weight-semi-bold">260 نفر</sapn>
        </div>
        <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-small bg-danger-light-color danger-dark-color">
          <IconUsers />
        </div>
      </div>
      <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-25 px-4">
        <div className="d-flex flex-column">
          <span className="secondary-text-color txt-size-small font-weight-regular">مجموع تامین مالی</span>
          <sapn className="txt-size-title font-weight-semi-bold">12300000 </sapn>
        </div>
        <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-small bg-success-light-color danger-dark-color">
          <IconClipboardCheck />
        </div>
      </div>
      <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-25 px-4">
        <div className="d-flex flex-column">
          <span className="secondary-text-color txt-size-small font-weight-regular">مجموع سرمایه گذاری</span>
          <sapn className="txt-size-title font-weight-semi-bold">260 </sapn>
        </div>
        <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-small bg-information-light-color information-dark-color">
          <IconCoins />
        </div>
      </div>
      <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-25 px-4">
        <div className="d-flex flex-column">
          <span className="secondary-text-color txt-size-small font-weight-regular">تعداد کاربران فعال</span>
          <sapn className="txt-size-title font-weight-semi-bold">130 کاربر</sapn>
        </div>
        <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-small bg-primary-light-color primary-dark-color">
          <IconUsersGroup />
        </div>
      </div>
    </div>
  );
}
