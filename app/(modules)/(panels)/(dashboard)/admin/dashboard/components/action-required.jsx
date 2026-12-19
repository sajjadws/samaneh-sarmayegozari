import { IconCalendarEvent, IconChevronLeft, IconFileSearch, IconMessageCircle, IconSearch } from "@tabler/icons-react";

export default function ActionRequired() {
  return (
    <div
      id="action-required"
      className="bg-card-color radius-all-normal d-flex flex-column shadow-light w-lg-100 w-40 gap-5 p-5"
    >
      <span className="font-weight-medium txt-size-normal title-text-color">موارد نیازمند اقدام</span>
      <div className="d-flex flex-column align-items-sm-start gap-2">
        <div className="d-flex justify-content-space-between align-items-center justify-content-sm-space-between w-100">
          <div className="d-flex align-items-center gap-2">
            <div className="box-icon bg-primary-light-color radius-all-normal d-flex justify-content-center align-items-center primary-color p-1">
              <IconCalendarEvent size={28} stroke={1.2} />
            </div>
            <span className="txt-size-subtitle">درخواست‌های تامین مالی جدید</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-count-action radius-all-full d-flex justify-content-center align-items-center bg-danger-light-color danger-regular-color txt-size-small">
              2
            </div>
            <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color" />
          </div>
        </div>
        <div className="d-flex justify-content-space-between align-items-center justify-content-sm-space-between w-100">
          <div className="d-flex align-items-center gap-2">
            <div className="box-icon bg-primary-light-color radius-all-normal d-flex justify-content-center align-items-center primary-color p-1">
              <IconSearch size={28} stroke={1.2} />
            </div>
            <span className="txt-size-subtitle">طرح‌های در انتظار بررسی</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-count-action radius-all-full d-flex justify-content-center align-items-center bg-danger-light-color danger-regular-color txt-size-small">
              5
            </div>
            <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color" />
          </div>
        </div>
        <div className="d-flex justify-content-space-between align-items-center justify-content-sm-space-between w-100">
          <div className="d-flex align-items-center gap-2">
            <div className="box-icon bg-primary-light-color radius-all-normal d-flex justify-content-center align-items-center primary-color p-1">
              <IconMessageCircle size={28} stroke={1.2} />
            </div>
            <span className="txt-size-subtitle">تیکت های باز</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-count-action radius-all-full d-flex justify-content-center align-items-center bg-danger-light-color danger-regular-color txt-size-small">
              8
            </div>
            <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color" />
          </div>
        </div>
        <div className="d-flex justify-content-space-between align-items-center justify-content-sm-space-between w-100">
          <div className="d-flex align-items-center gap-2">
            <div className="box-icon bg-primary-light-color radius-all-normal d-flex justify-content-center align-items-center primary-color p-1">
              <IconFileSearch size={28} stroke={1.2} />
            </div>
            <span className="txt-size-subtitle">تراکنش های در انتظار بررسی</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <div className="wrapper-count-action radius-all-full d-flex justify-content-center align-items-center bg-danger-light-color danger-regular-color txt-size-small">
              1
            </div>
            <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color" />
          </div>
        </div>
      </div>
    </div>
  );
}
