import { Button } from "@/miz/themes/react/button/button";
import { useState } from "react";
import EditBankNumber from "./edit-bank-information";
import { Modal } from "@/miz/themes/react/modal/modal";

export default function BankformationPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="d-flex flex-column h-100 w-100 gap-4">
      <h2 className="primary-color font-weight-bold py-2 px-5 gradient-light-primary radius-all border-success-regular-color bw-3 bis-style-solid radius-all-normal txt-size-title title-text-color">اطلاعات بانکی</h2>
      <div className="d-flex flex-column h-100 overflow-y-scroll">
        <div className="d-flex align-items-center text-color txt-size-normal justify-content-space-between bw-1 border-color bb-style-solid gap-2 pt-6">
          <span className="white-space-nowrap">نام بانک</span>
          <span variant="success">بانک سامان</span>
        </div>
        <div className="d-flex align-items-center text-color txt-size-normal justify-content-space-between bw-1 border-color bb-style-solid gap-2 pt-6">
          <span className="white-space-nowrap">شماره حساب</span>
          <span variant="success">6219-****-****-4933</span>
        </div>
        <div className="d-flex align-items-center text-color txt-size-normal justify-content-space-between bw-1 border-color bb-style-solid gap-2 pt-6">
          <span className="white-space-nowrap">شماره شبا</span>
          <span variant="success">IR**-**** **** **** 1245</span>
        </div>
      </div>
      <Button
        onClick={() => setOpen(true)}
        type="button"
        className="w-fit-content d-flex justify-content-end align-self-end"
      >
        ویرایش حساب بانکی
      </Button>
      <Modal title="ویرایش اطلاعات" isOpen={open} onClose={() => setOpen(false)}>
        <EditBankNumber />
      </Modal>
    </div>
  );
}
