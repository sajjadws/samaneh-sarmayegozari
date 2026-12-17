"use client";

import { useState } from "react";

import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "@/miz/themes/react/modal/modal";
import StatusAccount from "./account-status";
import { Badge } from "@/miz/themes/react";

function statusBadge(status){
  switch (status){
    case "approved":
      return (<Badge variant="success">تایید شده</Badge>);
    case "rejected":
      return (<Badge variant="danger">رد شده</Badge>);
    case "pending":
      return (<Badge variant="warning">درحال بررسی</Badge>);
  }
}

export default function StatusActions({ cellData }) {
  const userId = cellData.row.original.id;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" onClick={() => setIsOpen(true)} aria-label="ویرایش وضعیت">
        {statusBadge(cellData.getValue())}
      </Button>

      <Modal
        title="تغییر وضعیت کاربر"
        description={`وضعیت حساب کاربر را تغییر دهید`}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <StatusAccount />
      </Modal>
    </div>
  );
}
