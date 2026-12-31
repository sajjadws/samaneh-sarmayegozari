"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import PasswordRecovery from "./components/password-recovery";
import NumberVerification from "./components/number-verification";
import NewPassword from "./components/new-password";
import SuccessChangePassword from "./components/success-change-pasword";
import BackHelper from "@/components/handle-back";

export default function UserForgotPassword() {
  const pathname = usePathname();

  const isDark = false;

  const [step, setStep] = useState(0);
  const [defaultValues, setDefaultValues] = useState({
    phoneNumber: "",
    code: "",
  });

  const handleChangeStep = (step = 0, values = {}) => {
    setDefaultValues((prev) => ({ ...prev, ...values }));
    setStep(step);
  };

  return (
    <div id="user-signup" className="section bg-color p-0">
      <div className="d-grid grid-2 grid-md-1 container w-100">
        <div className="h-100vh block p-5">
          <div className="card-shadow bg-color radius-all-large d-flex flex-column align-items-center justify-content-center shadow-light h-100 w-100 gap-4 overflow-hidden">
            <div className="d-flex flex-column align-items-center justify-content-center p-sm-2 h-100 w-100 gap-5 p-12">
              {step === 0 ? (
                <PasswordRecovery key={pathname} handleChangeStep={handleChangeStep} defaultValues={defaultValues} />
              ) : step === 1 ? (
                <NumberVerification key={pathname} handleChangeStep={handleChangeStep} defaultValues={defaultValues} />
              ) : step === 2 ? (
                <NewPassword key={pathname} defaultValues={defaultValues} />
              ) : (
                <SuccessChangePassword key={pathname} defaultValues={defaultValues} />
              )}
            </div>
          </div>
        </div>
        <div className="block">
          <BackHelper />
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
