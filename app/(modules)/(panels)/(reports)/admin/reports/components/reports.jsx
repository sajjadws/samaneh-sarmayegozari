import { IconChartBar, IconChevronLeft, IconFileDescription, IconUser } from "@tabler/icons-react";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";

export default function Reports() {
  return (
    <div className="d-flex flex-column radius-all-normal shadow-light bg-card-color px-sm-2 py-sm-3 w-100 gap-4 px-8 py-5">
      <Link href={routes.panels.admin.users} className="d-flex justify-content-space-between align-items-center primary-border-right report-box bg-card-color radius-all-normal px-4 py-3">
        <div className="d-flex align-items-center gap-2 z-index-1">
          <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-primary-light-color information-dark-color">
            <IconUser size={20} stroke={1.2} />
          </div>
          <div className="d-flex flex-column">
            <span className="font-weight-medium txt-size-normal title-text-color">مدیریت کاربران</span>
            <span className="txt-size-small secondary-text-color">مشاهده و ویرایش کابران</span>
          </div>
        </div>
        <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color z-index-1" />
      </Link>
      <Link href={routes.panels.admin.reports} className="d-flex justify-content-space-between align-items-center report-box primary-border-right bg-card-color radius-all-normal px-4 py-3">
        <div className="d-flex align-items-center gap-2 z-index-1">
          <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-primary-light-color information-dark-color">
            <IconChartBar size={20} stroke={1.2} />
          </div>
          <div className="d-flex flex-column">
            <span className="font-weight-medium txt-size-normal title-text-color">گزارش گیری</span>
            <span className="txt-size-small secondary-text-color">دریافت گزارش های سامانه</span>
          </div>
        </div>
        <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color z-index-1" />
      </Link>
      <Link href={routes.panels.admin.projects} className="d-flex justify-content-space-between align-items-center primary-border-right report-box bg-card-color radius-all-normal px-4 py-3">
        <div className="d-flex align-items-center gap-2 z-index-1">
          <div className="wrapper-icon-manegement radius-all-small bg-primary-light-color information-dark-color d-flex justify-content-center align-items-center">
            <IconFileDescription size={20} stroke={1.2} />
          </div>
          <div className="d-flex flex-column">
            <span className="font-weight-medium txt-size-normal title-text-color">مدیریت طرح ها</span>
            <span className="txt-size-small secondary-text-color">بررسی و تایید طرح ها</span>
          </div>
        </div>
        <IconChevronLeft size={28} stroke={1.2} className="secondary-text-color z-index-1" />
      </Link>
    </div>
  );
}
