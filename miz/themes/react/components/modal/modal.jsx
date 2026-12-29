"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/miz/themes/react/dialog/dialog";
import { cn } from "cn";

export const Modal = ({
  title,
  description,
  isOpen,
  onClose,
  children,
  empty = "هیچ موردی یافت نشد",
  showCloseButton = true,
  className,
  classNameContent,
}) => {
  const onChange = (open) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog className={className} open={isOpen} onOpenChange={onChange}>
      <DialogContent className={classNameContent} showCloseButton={showCloseButton}>
        {title || description ? (
          <DialogHeader>
            {title && <DialogTitle className="title-text-color txt-size-title">{title}</DialogTitle>}
            {description && (
              <DialogDescription className="txt-size-normal secondary-text-color">{description}</DialogDescription>
            )}
          </DialogHeader>
        ) : (
          empty
        )}
        <div className={cn("w-100 gap-3 pt-7", (title == " ") ? "" : "border-color bw-1 bt-style-solid")}>{children}</div>
      </DialogContent>
    </Dialog>
  );
};
