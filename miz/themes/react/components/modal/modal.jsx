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
}) => {
  const onChange = (open) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      <DialogContent showCloseButton={showCloseButton}>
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
