"use client";

import Link from "next/link";
import { Button } from "@/miz/themes/react";
import Modal from "@/miz/themes/react/modal/modal";
import { useState } from "react";
import DeleteModal from "@/miz/themes/react/delete-modal/delete-modal";

export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const deleteUser = async (id) => {
    console.log("deleteeeeeeeee");
  };

  return (
    <div>
      <Button>
        <Link href={"/auth/admin/login"}>لاگین ادمین</Link>
      </Button>
      <Button>
        <Link href={"/admin/dashboard"}>داشبورد ادمین</Link>
      </Button>
      <Button>
        <Link href={"/user/dashboard"}>داشبورد کاربر</Link>
      </Button>

      <Button onClick={() => setIsOpen(true)}>مودال</Button>

      <Modal
        open={isOpen}
        close={setIsOpen}
        title="نمایش اطلاعات"
        description="اطلاعات موردنظر شما"
        hasContent={true}
        showCloseButton={true}
        showHeader={true}
      >
        {/* <p>این محتوای اختصاصی Modal است.</p> */}
      </Modal>

      <Button onClick={() => setOpenDelete(true)}>مودال حذف</Button>

      <DeleteModal open={openDelete} close={setOpenDelete} deleteFunction={deleteUser} title="کاربر جدید">
        <p>این محتوای اختصاصی Modal است.</p>
      </DeleteModal>
    </div>
  );
}
