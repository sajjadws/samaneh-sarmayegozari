import { IconCircleX } from "@tabler/icons-react";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/miz/themes/react/dialog/dialog";

function Modal({
  title,
  description,
  open,
  close,
  children,
  trigger,
  hasContent = true,
  showCloseButton = true,
}) {

  const EmptyState = () => {
    return <p>هیچ موردی یافت نشد.</p>
  }

  const DefaultState = () => {
    return (

      <DialogHeader>
        <DialogTitle>
          {title}
        </DialogTitle>

        {description && (
          <DialogDescription>
            {description}
          </DialogDescription>
        )}
      </DialogHeader>
    );
  }


  return (
    <Dialog open={open} onOpenChange={close}>

      <DialogContent>


        {hasContent ? (
          <DefaultState title={title} description={description} />
        ) : (
          <EmptyState />
        )}

        {children}
      </DialogContent>
    </Dialog>
  );
}

export default Modal;