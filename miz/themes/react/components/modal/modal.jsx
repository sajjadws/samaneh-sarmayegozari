"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/miz/themes/react/dialog/dialog";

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
        <div className="w-full gap-3 border-color bw-1 bt-style-solid pt-7">{children}</div>
      </DialogContent>
    </Dialog>
  );
};
