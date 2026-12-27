"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { Button } from "@/miz/themes/react";
import { cn } from "cn";
import BackHelper from "@/components/handle-back";

export function PageHeader({ className, title, description, showBackLink = true }) {
  const router = useRouter();

  return (
    <div
      className={cn(
        "d-flex justify-content-space-between align-items-end align-items-md-center mb-8 flex-row",
        className,
      )}
    >
      <div className="d-flex flex-column gap-2">
        <h1 className="txt-size-mid-title font-weight-bold text-color">{title}</h1>
        {description && <p className="txt-size-normal secondary-text-color font-weight-semi-bold">{description}</p>}
      </div>

      {showBackLink && (
        <div
          className="return-link d-flex align-items-center primary-color w-md-fit-content justify-content-sm-end cursor-pointer gap-1"
          onClick={() => router.back()}
        >
          <Button className="txt-size-normal user-select-none text-title-color" variant="ghost">
            <span>بازگشت</span>
            <IconArrowLeft />
          </Button>
        </div>
      )}
    </div>
  );
}
