"use client";

import { PageHeader, Button } from "@/miz/themes/react";
import RequestDetails from "./components/request-details";
import UserInfo from "./components/user-info";
import FinancialInfo from "./components/financial-info";
import Appendices from "./components/appendices";
import { Modal } from "@/miz/themes/react";
import { useState } from "react";
import RequestRejected from "./components/request-rejected";

export default function DetailsRequest() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="d-flex flex-column gap-4">
        <PageHeader title="جزئیات درخواست" />
        <RequestDetails />
        <UserInfo />
        <FinancialInfo />
        <Appendices />
        <div className="d-flex align-items-center justify-content-end gap-2">
          <Button variant="outline" onClick={() => setIsOpen(true)}>
            رد درخواست
          </Button>
          <Button variant="default">تایید درخواست</Button>
        </div>
      </div>
      <Modal title="رد درخواست" isOpen={isOpen} onClose={() => setIsOpen(false)} className="radius-all-large bg-color">
        <RequestRejected />
      </Modal>
    </>
  );
}
