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
  classNameContent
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
            {title && <DialogTitle className="text-base ltr:ml-4 rtl:mr-4 rtl:text-right">{title}</DialogTitle>}
            {description && (
              <DialogDescription className="ltr:ml-4 rtl:mr-4 rtl:text-right">{description}</DialogDescription>
            )}
          </DialogHeader>
        ) : (
          empty
        )}
        <div className="w-full gap-3 ltr:flex-row-reverse rtl:ml-auto rtl:flex-row">{children}</div>
      </DialogContent>
    </Dialog>
  );
};
