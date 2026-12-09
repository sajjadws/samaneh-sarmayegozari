"use client";

import Link from "next/link";
import { Button } from "@/miz/themes/react";
import { Modal } from "@/miz/themes/react/modal/modal";
import { useState } from "react";
import DeleteModal from "@/miz/themes/react/delete-modal/delete-modal";

export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [Open, setOpen] = useState(false);

  const handleDelete = async (id) => {
    console.log("حذف کاربر با شناسه:", id);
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
      <Button>
        <Link href={"/admin/projects"}>طرح های ادمین</Link>
      </Button>

      <Button onClick={() => setOpen(true)}>Modal</Button>

      <Modal title="کاربر" showCloseButton={true} isOpen={Open} onClose={() => setOpen(false)}>
        <p>محتوای داخل مودال اینجا قرار می‌گیرد.</p>
      </Modal>

      <Button onClick={() => setIsOpen(true)}> مودال حذف</Button>

      <DeleteModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        // id={id}
        title="کابر"
        deleteFunction={handleDelete}
      />
    </div>
  );
}