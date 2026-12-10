"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { Button } from "@/miz/themes/react";
import { cn } from "cn";

export function PageHeader({ className, title, description }) {
  const router = useRouter();

  return (
    <div className={cn("d-flex justify-content-space-between align-items-end flex-row", className)}>
      <div>
        <h1 className="txt-size-mid-title font-weight-bold text-color">{title}</h1>
        <p className="txt-size-title secondary-text-color">{description}</p>
      </div>

      <div
        className="return-link d-flex align-items-center primary-color cursor-pointer gap-1"
        onClick={() => router.back()}
      >
        {/* <span className="txt-size-normal user-select-none">بازگشت</span>
        <IconArrowLeft /> */}
        <Button className="txt-size-normal user-select-none" variant="ghost">
          <span>بازگشت</span>
          <IconArrowLeft />
        </Button>
      </div>
    </div>
  );
}
