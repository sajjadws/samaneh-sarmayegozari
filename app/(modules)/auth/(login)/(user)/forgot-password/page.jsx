"use client";

import Image from "next/image";
import { useState } from "react";
import { IconArrowLeft } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import PasswordRecovery from "./components/password-recovery";
import NumberVerification from "./components/number-verification";
import NewPassword from "./components/new-password";
import SuccessChangePassword from "./components/success-change-pasword";
import "@/sass/pages/_auth.scss";

export default function UserForgotPassword() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [step, setStep] = useState(0);

  return (
    <div id="user-signup" className="section bg-color p-0">
      <div className="d-grid grid-2 grid-md-1 container w-100">
        <div className="h-100vh block p-5">
          <div className="card-shadow bg-color radius-all-large d-flex flex-column align-items-center justify-content-center shadow-light h-100 w-100 gap-4 overflow-hidden">
            <div className="d-flex flex-column align-items-center justify-content-center p-sm-2 h-100 w-100 gap-5 p-12">
              {step === 0 ? (
                <PasswordRecovery setStep={setStep} />
              ) : step === 1 ? (
                <NumberVerification setStep={setStep} />
              ) : step === 2 ? (
                <NewPassword setStep={setStep} />
              ) : (
                <SuccessChangePassword setStep={setStep} />
              )}
            </div>
          </div>
        </div>
        <div className="block">
          <div
            className="return-link d-flex align-items-center primary-color position-absolute cursor-pointer gap-1"
            onClick={() => router.back()}
          >
            <span className="txt-size-normal primary-color user-select-none">بازگشت</span>
            <IconArrowLeft />
          </div>
          <Image
            className="h-100vh d-md-none w-100 object-cover"
            src={isDark ? "/media/images/sarmayeh-dark.jpg" : "/media/images/sarmayeh.png"}
            alt="login"
            width={1200}
            height={800}
          />
        </div>
      </div>
    </div>
  );
}
