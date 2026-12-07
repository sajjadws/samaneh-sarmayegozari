import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/miz/themes/react/dialog/dialog";

function Modal({
  title,
  description,
  open,
  close,
  children,
  hasContent = true,
  showCloseButton = true,
  showHeader = true,
}) {
  const EmptyState = () => {
    return <p>هیچ موردی یافت نشد.</p>;
  };

  const DefaultState = () => {
    return (
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>

        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>
    );
  };

  return (
    <Dialog open={open} onOpenChange={close} showHeader={false}>
      <DialogContent showCloseButton={showCloseButton}>
        {showHeader && (hasContent ? <DefaultState /> : <EmptyState />)}

        {children}
      </DialogContent>
    </Dialog>
  );
}

export default Modal;
