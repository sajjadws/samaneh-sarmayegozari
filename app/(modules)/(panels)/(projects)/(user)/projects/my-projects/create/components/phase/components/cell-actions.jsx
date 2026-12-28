import { Button } from "@/miz/themes/react/button/button";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { Modal } from "@/miz/themes/react";
import DeleteModal from "@/miz/themes/react/delete-modal/delete-modal";
import { useState } from "react";
import FormPhase from "./form-phase";

export default function CellActions() {
  const [isOpen, setIsOpen] = useState(false);
  const [doOpen, setDoOpen] = useState(false);
  return (
    <>
      <div className="d-flex align-items-center gap-1">
        <Button variant="success" size="icon-sm" onClick={() => setDoOpen(true)}>
          <IconEdit />
        </Button>
        <Button variant="danger" size="icon-sm" onClick={() => setIsOpen(true)}>
          <IconTrash />
        </Button>
      </div>

      <Modal
        title="ویرایش دسترسی ها"
        isOpen={doOpen}
        onClose={() => setDoOpen(false)}
        className="radius-all-large bg-color"
      >
        <FormPhase />
      </Modal>

      {/* <DeleteModal title=" این مورد" deleteFunction={} isOpen={isOpen} onClose={() => setIsOpen(false)} /> */}
      <DeleteModal title=" این مورد" isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
