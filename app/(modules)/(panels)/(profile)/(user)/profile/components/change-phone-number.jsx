import { useState } from "react";
import { IconEdit } from "@tabler/icons-react";
import { Modal } from "@/miz/themes/react/modal/modal";
import EnterPhoneNumber from "./enter-form-number";
import VerifyCode from "./verify-code";

export default function ChangePhoneNumber({ phoneNumber }) {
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
      <div className="box bw-1 border-color border-style-solid radius-all-small d-flex align-items-center justify-content-space-between w-75 p-4">
        <span className="text-color txt-size-subtitle font-weight-regular">{phoneNumber}</span>
        <button className="btn-edit aspect-ratio-1x1 overflow-hidden cursor-pointer" onClick={() => setIsOpen(true)}>
          <IconEdit className="secondary-text-color" />
        </button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="ویرایش شماره موبایل">
          {step === 1 ? (
            <EnterPhoneNumber setIsOpen={setIsOpen} userData={userData} handleChangeStep={handleChangeStep} />
          ) : (
            <VerifyCode setIsOpen={setIsOpen} userData={userData} handleChangeStep={handleChangeStep} />
          )}
        </Modal>
      </div>
    </div>
  );
}
