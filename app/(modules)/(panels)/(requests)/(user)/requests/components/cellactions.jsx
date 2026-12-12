import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/miz/themes/react//modal/modal";
import RequestInfo from "./request-details-modal";

export default function CellActions({ cellData }) {
  const RequestId = cellData.row.original.id;
  const [isOpen, setIsOpen] = useState(false);
  const requestsData = [
    {
      id: 1,
      type: "افزایش موجودی",
      amount: 50000000,
      createdAt: "1405/01/01",
      status: "pending",
    },
  ];
  return (
    <div>
      <Button
        size="sm"
        variant="default"
        onClick={() => setIsOpen(true)}
        className="txt-size-small radius-all-small px-2 py-2"
      >
        مشاهده جزئیات
      </Button>

      <Modal title="جزئیات درخواست" isOpen={isOpen} onClose={() => setIsOpen(false)} size="lg" variant="lg">
        {requestsData.map((request) => (
          <RequestInfo key={request.id} request={request} />
        ))}
      </Modal>
    </div>
  );
}
