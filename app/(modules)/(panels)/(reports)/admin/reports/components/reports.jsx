import { IconChartBar, IconChevronLeft, IconFileDescription, IconUser } from "@tabler/icons-react";
import "./reports.scss";
import { Separator } from "@/miz/themes/react/separator/separator";

export default function Reports() {
  return (
    <div className="d-flex flex-column radius-all-normal shadow-light bg-card-color w-100 px-10 py-7">
      <div className="d-flex justify-content-space-between align-items-center bg-card-color py-3">
        <div className="d-flex align-items-center gap-2">
          <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-information-light-color information-dark-color">
            <IconUser size={20} stroke={1.2} />
          </div>
          <div className="d-flex flex-column">
            <span className="font-weight-medium txt-size-normal title-text-color">مدیریت کاربران</span>
            <span className="txt-size-small secondary-text-color">مشاهده و ویرایش کابران</span>
          </div>
        </div>
        <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color" />
      </div>
      <Separator />
      <div className="d-flex justify-content-space-between align-items-center bg-card-color py-3">
        <div className="d-flex align-items-center gap-2">
          <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-information-light-color information-dark-color">
            <IconChartBar size={20} stroke={1.2} />
          </div>
          <div className="d-flex flex-column">
            <span className="font-weight-medium txt-size-normal title-text-color">گزارش گیری</span>
            <span className="txt-size-small secondary-text-color">دریافت گزارش های سامانه</span>
          </div>
        </div>
        <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color" />
      </div>
      <Separator />
      <div className="d-flex justify-content-space-between align-items-center bg-card-color py-3">
        <div className="d-flex align-items-center gap-2">
          <div className="wrapper-icon-manegement radius-all-small bg-information-light-color information-dark-color d-flex justify-content-center align-items-center">
            <IconFileDescription size={20} stroke={1.2} />
          </div>
          <div className="d-flex flex-column">
            <span className="font-weight-medium txt-size-normal title-text-color">مدیریت طرح ها</span>
            <span className="txt-size-small secondary-text-color">بررسی و تایید طرح ها</span>
          </div>
        </div>
        <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color" />
      </div>
    </div>
  );
}
