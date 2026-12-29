import { Button } from "@/miz/themes/react/button/button";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { Modal, toast } from "@/miz/themes/react";
import DeleteModal from "@/miz/themes/react/delete-modal/delete-modal";
import { useState } from "react";
import FormPhase from "./form-phase";
import { updateById } from "../actions/crud";

export default function CellActions({ cellData, setDataPhases }) {
  const [isOpen, setIsOpen] = useState(false);
  const [doOpen, setDoOpen] = useState(false);

  const handelEditSave = async (values) => {
    const res = await updateById(values, cellData.id);

    if (res?.ok) {
      setDataPhases((prev) =>
      prev.map((item) =>
        item.id === res.data.id ? res.data : item
      )
    );

      setDoOpen(false);

      toast.add({
        title: res.message,
      });
    }

    return res;
  };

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
        <FormPhase initialData={cellData} onCancel={() => setDoOpen(false)} onSave={handelEditSave} />
      </Modal>

      {/* <DeleteModal title=" این مورد" deleteFunction={} isOpen={isOpen} onClose={() => setIsOpen(false)} /> */}
      <DeleteModal title=" این مورد" isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
