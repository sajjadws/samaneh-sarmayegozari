import { useState } from "react";
import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "@/miz/themes/react//modal/modal";
import { Badge } from "@/miz/themes/react/badge/badge";

export default function StatusActions({ cellData }) {
  const userId = cellData.row.original.id;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="d-flex align-items-center w-fit-content gap-1">
      <Button onClick={() => setIsOpen(true)} aria-label="ویرایش پروژه">
        <Badge variant="secondary" className="on-primary-color radius-all-full">
          درحال بررسی
        </Badge>
      </Button>

      <Modal title="عنوان مودال" isOpen={isOpen} onClose={() => setIsOpen(false)}></Modal>
    </div>
  );
}
