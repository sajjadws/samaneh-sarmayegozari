"use client";

import { useState } from "react";

import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "@/miz/themes/react/modal/modal";
import { Badge } from "@/miz/themes/react/badge/badge";
import RollModal from "./roll-modal";

export default function RollAction({ cellData }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" onClick={() => setIsOpen(true)} aria-label="ویرایش وضعیت">
        <Badge variant="secondary">در حال بررسی</Badge>
      </Button>

      <Modal
        title="تغییر نقش"
        description={`نقش کاربر مورد نظر را تغییر دهید.`}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <RollModal />
      </Modal>
    </div>
  );
}
