import PersonalInFormation from "./personal-information";
import AccountInformationPage from "./account-information";
import { useState } from "react";
import BankformationPage from "./bank-information";

export default function AsideCard({ step }) {
  function PageStep() {
    if (step === 1) {
      return <PersonalInFormation />;
    } else if (step === 2) {
      return <AccountInformationPage />;
    } else if (step === 3) {
      return <BankformationPage />;
    }
  }

  return <div className="card-information order-xl-2 bg-specific-color radius-all-normal w-100 px-10 py-14">{PageStep()}</div>;
}
