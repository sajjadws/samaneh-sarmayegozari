"use client";

import { Button } from "@/miz/themes/react";
import { IconCircleCheck } from "@tabler/icons-react";
import Link from "next/link";

export default function SuccessProject({ project, onViewDetails, onDashboard }) {
  const title = project?.title || "طرح سرمایه‌گذاری شما";

  return (
    <div
      className="project-success-overlay position-fixed z-index-10 d-flex align-items-center bg-color justify-content-center w-100 px-3 py-3"
      dir="rtl"
    >
      <div className="bg-color radius-all-medium d-flex position-relative flex-column align-items-center w-md-80 w-sm-100 h-80 w-60 gap-4 p-10">
        <div className="success-icon-wrapper radius-all-full bg-primary-light-color">
          <IconCircleCheck size={90} stroke={1.1} />
        </div>

        <div className="d-flex flex-column align-items-center justify-content-center">
          <h1 className="txt-size-mid-title title-text-color font-weight-bold">طرح شما با موفقیت ثبت شد!</h1>

          <p className="txt-size-normal secondary-text-color txt-align-center font-weight-medium">
            اطلاعات و مدارک طرح شما ثبت شده و برای بررسی به تیم کارشناسی ارسال شده است.
          </p>
        </div>

        <div className="bg-card-color shadow-light radius-all-normal w-100 p-10">
          <div className="success-info-row d-flex justify-content-space-between align-items-center gap-4">
            <span className="txt-size-normal secondary-text-color">عنوان طرح</span>
            <strong className="txt-size-normal text-color">{title}</strong>
          </div>

          <div className="success-info-row d-flex justify-content-space-between align-items-center gap-4">
            <span className="txt-size-normal secondary-text-color">وضعیت طرح</span>
            <strong className="txt-size-normal text-color">در حال بررسی</strong>
          </div>

          <div className="d-flex flex-column gap-4">
            <Link href={""}>
              <Button
                variant="default"
                className="radius-all-normal d-flex justify-content-center align-items-center txt-size-normal font-weight-medium w-100"
              >
                مشاهده جزئیات طرح
              </Button>
            </Link>

            <Link href={routes.panels.user.dashboard}>
              <Button
                variant="outline"
                className="radius-all-normal d-flex justify-content-center align-items-center txt-size-normal font-weight-medium w-100"
              >
                بازگشت به پنل کاربری
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
