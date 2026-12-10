"use client";

import { Modal } from "@/miz/themes/react";
import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";
import { useState } from "react";

export default function CellActions() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Link href="">
        <Button
          onClick={() => setOpen(true)}
          size="sm"
          variant="default"
          className="txt-size-small radius-all-small px-2 py-2"
        >
          مشاهده جزئیات
        </Button>
      </Link>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={"سرمایه گذاری با موفقیت انجام شد."}
        description={"سرمایه گذاری شما در طرح “ توسعه نیروگاه خورشیدی “ ثبت شد."}
      />
    </>
  );
}
