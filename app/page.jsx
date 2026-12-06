"use client";

import Link from "next/link";
import { Button } from "@/miz/themes/react";
import Modal from "@/miz/themes/react/modal/modal";
import { useState } from "react";


export default function HomePage() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button>
        <Link href={"/admin/login"}>لاگین ادمین</Link>
      </Button>
      <Button>
        <Link href={"/admin/dashboard"}>داشبورد ادمین</Link>
      </Button>
      <Button>
        <Link href={"/user/dashboard"}>داشبورد کاربر</Link>
      </Button>

      <Button onClick={() => setIsOpen(true)}>
        مودال
      </Button>
      <Modal
        open={isOpen}
        close={setIsOpen}
        title="نمایش اطلاعات"
        description="اطلاعات موردنظر شما"
        hasContent={true}
      >
        {/* <p>این محتوای اختصاصی Modal است.</p> */}
      </Modal>
    </div>
  );
}
