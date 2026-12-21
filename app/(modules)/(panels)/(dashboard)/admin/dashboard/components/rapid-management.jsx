import { routes } from "@/lib/routes/routes";
import {
  IconChartBar,
  IconChevronLeft,
  IconFileDescription,
  IconMessageDots,
  IconReceipt,
  IconUser,
  IconWallet,
} from "@tabler/icons-react";
import Link from "next/link";

export default function RapidManagementComponents() {
  return (
    <div
      id="rapid-management"
      className="bg-card-color radius-all-normal d-flex flex-column shadow-light w-lg-100 w-30 gap-5 p-5"
    >
      <span className="font-weight-medium txt-size-normal title-text-color">مدیریت سریع</span>
      <div className="d-flex flex-column gap-5">
        <Link href={routes.panels.admin.projects} className="box d-flex primary-border-right justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2 z-index-1">
            <div className="wrapper-icon-manegement radius-all-small bg-primary-light-color information-dark-color d-flex justify-content-center align-items-center">
              <IconFileDescription size={20} stroke={1.2} />
            </div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت طرح ها</span>
              <span className="txt-size-small secondary-text-color">بررسی و تایید طرح ها</span>
            </div>
          </div>
          <IconChevronLeft size={28} stroke={1.2} className="z-index-1 secondary-text-color" />
        </Link>
        <Link href={routes.panels.admin.users} className="box d-flex primary-border-right justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2 z-index-1">
            <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-primary-light-color information-dark-color">
              <IconUser size={20} stroke={1.2} />
            </div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت کاربران</span>
              <span className="txt-size-small secondary-text-color">مشاهده و ویرایش کابران</span>
            </div>
          </div>
          <IconChevronLeft size={28} stroke={1.2} className="z-index-1 secondary-text-color" />
        </Link>
        <Link href={routes.panels.admin.financial.root} className="box d-flex primary-border-right justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2 z-index-1">
            <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-primary-light-color information-dark-color">
              <IconWallet size={20} stroke={1.2} />
            </div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت مالی</span>
              <span className="txt-size-small secondary-text-color">پرداخت سود، عودت و وجه</span>
            </div>
          </div>
          <IconChevronLeft size={28} stroke={1.2} className="z-index-1 secondary-text-color" />
        </Link>
        <Link href={routes.panels.admin.tickets.root} className="box d-flex primary-border-right justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2 z-index-1">
            <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-primary-light-color information-dark-color">
              <IconMessageDots size={20} stroke={1.2} />
            </div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت تیکت ها</span>
              <span className="txt-size-small secondary-text-color">پاسخ به درخواست ها</span>
            </div>
          </div>
          <IconChevronLeft size={28} stroke={1.2} className="z-index-1 secondary-text-color" />
        </Link>
        <Link href={routes.panels.admin.reports} className="box d-flex primary-border-right justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2 z-index-1">
            <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-primary-light-color information-dark-color">
              <IconChartBar size={20} stroke={1.2} />
            </div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">گزارش گیری</span>
              <span className="txt-size-small secondary-text-color">دریافت گزارش های سامانه</span>
            </div>
          </div>
          <IconChevronLeft size={28} stroke={1.2} className="z-index-1 secondary-text-color" />
        </Link>
        <Link href={routes.panels.admin.logs} className="box d-flex primary-border-right justify-content-space-between align-items-center shadow-light bg-section-color radius-all-normal p-3">
          <div className="d-flex align-items-center gap-2 z-index-1">
            <div className="wrapper-icon-manegement d-flex justify-content-center align-items-center radius-all-small bg-primary-light-color information-dark-color">
              <IconReceipt size={20} stroke={1.2} />
            </div>
            <div className="d-flex flex-column">
              <span className="font-weight-medium txt-size-normal text-color">مدیریت لاگ نگاری</span>
              <span className="txt-size-small secondary-text-color">مشاهده لاگ های فعالیت</span>
            </div>
          </div>
          <IconChevronLeft size={28} stroke={1.2} className="z-index-1 secondary-text-color" />
        </Link>
      </div>
    </div>
  );
}
