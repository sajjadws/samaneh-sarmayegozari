import { Button } from "@/miz/themes/react/button/button";
import { IconEdit, IconTrash } from "@tabler/icons-react";

export default function CellActions() {
  return (
    <>
      <div>
        <Button variant="danger" size="icon" onClick={() => setOpen(true)}>
          <IconEdit />
        </Button>
        <Button variant="success" size="icon">
          <IconTrash />
        </Button>
      </div>
    </>
  );
}
