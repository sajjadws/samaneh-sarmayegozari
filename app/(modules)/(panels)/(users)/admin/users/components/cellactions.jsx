import { useState } from "react";
import { Button } from "@/miz/themes/react/button/button";
import Modal from "@/miz/themes/react//modal/modal";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import Link from "next/link";
import { DialogTitle } from "@/miz/themes/react";

export default function CellActions({ cellData }) {
  const userId = cellData.row.original.id;
  const [open, setOpen] = useState(false);
  const [doOpen, setDoOpen] = useState(false);
  return (
    <div className="d-flex align-items-center w-fit-content gap-1">
      <Link href={`/admin/users/${userId}`}>
        <Button size="" variant="default" className="txt-size-small radius-all-small px-2 py-2">
          مشاهده جزئیات
        </Button>
      </Link>

      <Button size="icon-sm" variant="success" onClick={() => setOpen(true)} aria-label="ویرایش پروژه">
        <IconEdit />
      </Button>

      <Modal open={open} onOpenChange={setOpen}>
        <p>,nd</p>
      </Modal>

      <Button size="icon-sm" variant="danger" onClick={() => setDoOpen(true)} aria-label="حذف پروژه">
        <IconTrash />
      </Button>
    </div>
  );
}
