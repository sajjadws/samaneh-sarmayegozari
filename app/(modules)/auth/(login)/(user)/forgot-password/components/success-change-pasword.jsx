"use client";

import { IconCircleCheck } from "@tabler/icons-react";
import Link from "next/link";
// import "../style.scss";
import { Button } from "@/miz/themes/react";
import { routes } from "@/lib/routes/routes";

export default function SuccessChangePassword({ setStep }) {
  return (
    <div
      id="success-password"
      className="d-flex flex-column txt-align-center align-items-center justify-content-center w-100 gap-8"
    >
      <div className="wrapper-icon radius-all-full bg-primary-light-color d-flex align-items-center justify-content-center primary-color">
        <IconCircleCheck size={50} stroke={1.2} />
      </div>
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">
          رمز عبور با موفقیت تغییر کرد!
        </h1>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          اکنون میتوانید با رمز عبور جدید وارد حساب کاربری خود شوید.
        </p>
      </div>
      <Link href={routes.auth.user.login} className="w-100">
        <Button variant="default" className="w-100">
          ورود به حساب کاربری
        </Button>
      </Link>
    </div>
  );
}
