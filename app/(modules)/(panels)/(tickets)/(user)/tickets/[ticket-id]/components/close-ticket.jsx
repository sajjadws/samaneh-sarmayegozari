"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/miz/themes/react";
import { toast } from "@/miz/themes/react/toast/toast";
import { IconLock } from "@tabler/icons-react";
import { closeTicket } from "../../actions/crud";

export default function CloseTicket({ ticketId, status }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleCloseTicket = async () => {
    setLoading(true);

    try {
      const result = await closeTicket(ticketId);

      if (!result.ok) {
        toast.add({
          title: result.message,
        });
        return;
      }

      toast.add({
        title: "تیکت با موفقیت بسته شد.",
      });

      router.refresh();
    } catch (error) {
      console.error(error);

      toast.add({
        title: "خطا در بستن تیکت.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (status === "CLOSED") {
    return (
      <Button disabled variant="outline">
        <IconLock size={18} />
        تیکت بسته شده است
      </Button>
    );
  }

  return (
    <Button size="sm" disabled={loading} onClick={handleCloseTicket}>
      <IconLock size={18} />
      {loading ? "در حال بستن..." : "بستن تیکت"}
    </Button>
  );
}
