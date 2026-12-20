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
    <div className="d-flex align-items-center w-fit-content gap-1">
      {/* <Link href={`/admin/users/${userId}`}> */}
      <Link href={routes.panels.admin.profile.detials(userId)}>
        <Button size="sm" variant="default" className="txt-size-small radius-all-small px-2 py-2">
          مشاهده جزئیات
        </Button>
      </Link>

      <Button size="icon-xs" variant="success" onClick={() => setIsEditOpen(true)} aria-label="ویرایش پروژه">
        <IconEdit />
      </Button>

      <Modal title="ویرایش اطلاعات" isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} size="lg" variant="lg">
        <ProfileEditForm setIsOpen={setIsEditOpen} />
      </Modal>

      <Button size="icon-xs" variant="danger" onClick={() => setIsDeleteOpen(true)} aria-label="حذف پروژه">
        <IconTrash />
      </Button>

      <DeleteModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)}></DeleteModal>
    </div>
  );
}
