// import { routes } from "@/lib/routes/routes";
import { PageHeader } from "@/miz/themes/react";
import { IconChevronLeft, IconShieldCheck, IconUsers } from "@tabler/icons-react";
import Link from "next/link";
import { Suspense } from "react";

export default function AdminUserManagementPage({ searchParams }) {
  return (
    <>
      <PageHeader className="mb-8" title={"تنظیمات"} description={"مدیریت کارکنان و سطح دسترسی سامانه"} />
      <div className="flex-column bg-surface-color radius-all-normal shadow-1 block w-100 gap-4 p-10">
        <Link
          href={"settings/staff"}
          className="d-flex justify-content-space-between align-items-center bb-style-solid border-color bw-1 w-100 py-3"
        >
          <div className="d-flex align-items-center gap-4">
            <div className="d-flex bg-primary-light-color radius-all-normal aspect-ratio-1x1 p-4">
              <IconUsers className="text-color" />
            </div>
            <div className="d-flex flex-column">
              <span className="txt-size-mid-title text-color font-weight-bold">مدیریت کارکنان</span>
              <p className="txt-size-normal secondary-text-color font-weight-medium">
                مشاهده فهرست کاربران، تغییر نقش و فعال یا غیرفعال‌کردن حساب‌ها
              </p>
            </div>
          </div>
          <IconChevronLeft className="secondary-text-color" />
        </Link>
        <Link href={"settings/rolls"} className="d-flex justify-content-space-between align-items-center w-100 py-3">
          <div className="d-flex align-items-center gap-4">
            <div className="d-flex bg-primary-light-color radius-all-normal aspect-ratio-1x1 p-4">
              <IconShieldCheck className="text-color" />
            </div>
            <div className="d-flex flex-column">
              <span className="txt-size-mid-title text-color font-weight-bold">نقش‌ها و سطح دسترسی</span>
              <p className="txt-size-normal secondary-text-color font-weight-medium">
                تعیین مجوز مشاهده، ایجاد، ویرایش و حذف برای هر نقش
              </p>
            </div>
          </div>
          <IconChevronLeft className="secondary-text-color" />
        </Link>
      </div>
    </>
  );
}
