"use client";

import Image from "next/image";
import SignUpCard from "./components/signup-card";
import { useState } from "react";
import CompleteInformation from "./components/complete-information";
import NumberVerification from "./components/number-verification";
import BackHelper from "@/components/handle-back";
import { usePathname } from "next/navigation";

export default function UserSignUp() {
  const pathname = usePathname();

  const [isDark, setIsDark] = useState(false);
  const [step, setStep] = useState(0);
  const [defaultValues, setDefaultValues] = useState({
    phoneNumber: "",
    code: "",
  });

  console.log(defaultValues);

  const handleChangeStep = (step = 0, values = {}) => {
    console.log("values", values);
    setDefaultValues((prev) => ({ ...prev, ...values }));
    setStep(step);
  };

  return (
    <div id="user-signup" className="section bg-color p-0">
      <div className="d-grid grid-2 grid-md-1 container w-100">
        <div className="h-100vh block p-5">
          <div className="card-shadow bg-color radius-all-large d-flex flex-column align-items-center justify-content-center h-100 w-100 gap-4 overflow-hidden">
            <div className="d-flex flex-column align-items-center justify-content-center h-100 w-100 gap-5 p-12">
              {step === 0 ? (
                <SignUpCard
                  key={pathname}
                  handleChangeStep={handleChangeStep}
                  defaultValues={defaultValues}
                  setDefaultValues={setDefaultValues}
                />
              ) : step === 1 ? (
                <NumberVerification key={pathname} handleChangeStep={handleChangeStep} defaultValues={defaultValues} />
              ) : (
                <CompleteInformation key={pathname} defaultValues={defaultValues} />
              )}
            </div>
          </div>
        </div>
        <div className="block">
          <BackHelper onClicked={() => setStep(0)} />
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
