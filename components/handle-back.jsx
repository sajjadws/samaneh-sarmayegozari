"use client";

import { useRouter } from "next/navigation";
import { IconArrowLeft } from "@tabler/icons-react";
import { Button } from "@/miz/themes/react";
import { cn } from "cn";

export default function BackHelper({ title = "بازگشت", onClicked, className }) {
  const router = useRouter();

  return (
    <Button
      variant="ghost"
      className={cn(
        "return-link d-flex align-items-center primary-color position-absolute cursor-pointer gap-1",
        className,
      )}
      onClick={() => {
        onClicked && onClicked();
        router.back();
      }}
    >
      <span className="txt-size-normal primary-color user-select-none">{title}</span>
      <IconArrowLeft />
    </Button>
  );
}
