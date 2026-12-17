"use client";

import { useState } from "react";
import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "@/miz/themes/react/modal/modal";
import { Badge } from "@/miz/themes/react/badge/badge";
import StatusAccount from "./account-status";

export default function StatusActions({ cellData }) {
  const userId = cellData.row.original.id;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="sm" onClick={() => setIsOpen(true)} aria-label="ویرایش وضعیت">
        <Badge variant="success" className="radius-all-full">
          فعال
        </Badge>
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
