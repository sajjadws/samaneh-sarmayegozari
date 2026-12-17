"use client";

import { useState } from "react";
import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "@/miz/themes/react/modal/modal";
import PermissionTable from "./permission-table/permission-table";

export default function CellActions({ cellData }) {
  const userId = cellData.row.original.id;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="d-flex align-items-center w-fit-content gap-1">
      <Button variant="default" size="sm" onClick={() => setIsOpen(true)}>
        ویرایش دسترسی ها
      </Button>

      <Modal
        title="ویرایش دسترسی ها"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="radius-all-large bg-color"
      >
        <PermissionTable />
      </Modal>
    </div>
  );
}
