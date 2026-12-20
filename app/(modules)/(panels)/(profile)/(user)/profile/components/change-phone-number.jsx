import { useState } from "react";
import { IconEdit } from "@tabler/icons-react";
import { Modal } from "@/miz/themes/react/modal/modal";
import EnterPhoneNumber from "./enter-form-number";
import VerifyCode from "./verify-code";

export default function ChangePhoneNumber() {
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState({});

  const [step, setStep] = useState(2);

  const handleChangeStep = (step = 1, values = {}) => {
    setUserData((prev) => ({ ...prev, ...values }));
    setStep(step);
  };

  return (
    <div className="d-flex align-items-center justify-content-space-between gap-2">
      <p className="title-text-color font-weight-bold txt-size-normal w-35">شماره موبایل: </p>
      <div className="box bw-1 border-color border-style-solid radius-all-small d-flex align-items-center justify-content-end w-75 p-4">
        <button className="btn-edit" onClick={() => setIsOpen(true)}>
          <IconEdit className="secondary-text-color" />
        </button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="ویرایش شماره موبایل">
          {step === 1 ? (
            <EnterPhoneNumber userData={userData} handleChangeStep={handleChangeStep} />
          ) : (
            <VerifyCode userData={userData} handleChangeStep={handleChangeStep} />
          )}
        </Modal>
      </div>
    </div>
  );
}
