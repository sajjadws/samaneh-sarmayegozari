// import { routes } from "@/lib/routes/routes";
import { PageHeader } from "@/miz/themes/react";
import { IconChevronLeft, IconShieldCheck, IconUsers } from "@tabler/icons-react";
import Link from "next/link";
import { Suspense } from "react";

export default function AdminUserManagementPage({ searchParams }) {
  return (
    <>
      <PageHeader className="mb-8" title={"تنظیمات"} description={"مدیریت کارکنان و سطح دسترسی سامانه"} />
      <div className="flex-column bg-surface-color radius-all-normal block w-100 gap-4 p-10 shadow-1">
        <Link
          href={"/admin/settings/staff"}
          className="d-flex justify-content-space-between align-items-center bb-style-solid border-color bw-1 w-100 py-3"
        >
          <div className="d-flex align-items-center gap-4">
            <div className="d-flex bg-primary-light-color radius-all-normal p-4 aspect-ratio-1x1">
              <IconUsers className="primary-color"/>
            </div>
            <div className="d-flex flex-column">
              <span className="txt-size-mid-title text-color">مدیریت کارکنان</span>
              <p className="txt-size-normal secondary-text-color">مشاهده فهرست کاربران، تغییر نقش و فعال یا غیرفعال‌کردن حساب‌ها</p>
            </div>
          </div>
          <IconChevronLeft />
        </Link>
        <Link
          href={"/admin/settings/rolls"}
          className="d-flex justify-content-space-between align-items-center w-100 py-3"
        >
          <div className="d-flex align-items-center gap-4">
            <div className="d-flex bg-primary-light-color radius-all-normal p-4 aspect-ratio-1x1">
              <IconShieldCheck className="primary-color"/>
            </div>
            <div className="d-flex flex-column">
              <span className="txt-size-mid-title text-color">نقش‌ها و سطح دسترسی</span>
              <p className="txt-size-normal secondary-text-color">تعیین مجوز مشاهده، ایجاد، ویرایش و حذف برای هر نقش</p>
            </div>
          </div>
          <IconChevronLeft />
        </Link>
      </div>
    </>
  );
}
