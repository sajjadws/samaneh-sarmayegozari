import { useState } from "react";
import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "@/miz/themes/react//modal/modal";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import Link from "next/link";
import DeleteModal from "@/miz/themes/react/delete-modal/delete-modal";
import ProfileEditForm from "./profile-edit-form";
import { routes } from "@/lib/routes/routes";

export default function CellActions({ cellData }) {
  const userId = cellData.row.original.id;
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <div className="d-flex align-items-center w-fit-content align-items-stretch gap-1">
      <Link href={routes.panels.user.profile.detials(userId)}>
        <Button size="sm" variant="default" className="h-100">
          مشاهده جزئیات
        </Button>
      </Link>

      <Button size="icon-xs" variant="success" onClick={() => setIsEditOpen(true)} aria-label="ویرایش پروژه">
        <IconEdit />
      </Button>

      <Modal classNameContent="max-w-50 max-w-lg-70 max-w-md-90 max-w-sm-98" title="ویرایش اطلاعات" isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} size="lg" variant="lg">
        <ProfileEditForm setIsOpen={setIsEditOpen} />
      </Modal>

      <Button size="icon-xs" variant="danger" onClick={() => setIsDeleteOpen(true)} aria-label="حذف پروژه">
        <IconTrash />
      </Button>

      <DeleteModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)}></DeleteModal>
    </div>
  );
}
