"use client";

import { useState } from "react";
import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "@/miz/themes/react/modal/modal";
import { Badge } from "@/miz/themes/react/badge/badge";
import RollModal from "./roll-modal";

export default function RollAction({ cellData }) {
  const userId = cellData.row.original.id;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="sm" onClick={() => setIsOpen(true)} aria-label="ویرایش وضعیت">
        <Badge variant="warning" className="radius-all-full">
          ناظر
        </Badge>
      </Button>

      <Modal
        title="تغییر نقش"
        description={`نقش کاربر مورد نظر را تغییر دهید.`}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="radius-all-large"
      >
        <RollModal />
      </Modal>
    </div>
  );
}
