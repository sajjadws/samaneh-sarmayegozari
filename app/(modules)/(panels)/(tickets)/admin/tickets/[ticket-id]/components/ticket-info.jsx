"use client";

import { Card, CardTitle } from "@/miz/themes/react/card/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/miz/themes/react/select/select";
import { updateItem } from "../actions/crud";
import { useState } from "react";
import { useRouter } from "next/navigation";

const items = [
  {
    value: "ONREAD",
    label: "جدید",
  },
  {
    value: "READ",
    label: "در حال بررسی",
  },
  {
    value: "CLOSED",
    label: "بسته شده",
  },
];

export default function TicketInfo({ data }) {
  const router = useRouter();

  const [currentStatus, setCurrentStatus] = useState(data.status);
  const [loading, setLoading] = useState(false);

  async function handleStatusChange(value) {
    if (value === currentStatus) return;

    setLoading(true);

    try {
      const result = await updateItem(data.id, value);

      if (result.ok) {
        setCurrentStatus(value);
        router.refresh();
      } else {
        console.error(result.message);
      }
    } catch (error) {
      console.error("خطا در تغییر وضعیت تیکت:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="font-weight-bold d-flex flex-column shadow-light h-fit-content w-lg-100 radius-all-normal w-25 gap-4 border-none p-5">
      <div className="bw-1 border-color bb-style-solid p-0 pb-2">
        <CardTitle className="primary-color txt-size-title font-weight-bold">اطلاعات تیکت</CardTitle>
      </div>

      <div className="d-flex flex-column gap-4 p-0">
        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">نام کاربر:</span>

          <span className="text-color txt-size-normal font-weight-medium">
            {data.user?.name} {data.user?.family}
          </span>
        </div>

        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">زمان درخواست:</span>

          <span className="text-color txt-size-normal font-weight-medium">
            {new Date(data.createdAt).toLocaleDateString("fa-IR")}
          </span>
        </div>

        <div className="d-flex flex-column gap-1">
          <span className="txt-size-subtitle secondary-text-color font-weight-regular">تغییر وضعیت:</span>

          <Select value={currentStatus} onValueChange={handleStatusChange} disabled={loading} className="w-50">
            <SelectTrigger className="shadow-light">
              <SelectValue placeholder="انتخاب وضعیت">
                {items.find((item) => item.value === currentStatus)?.label}
              </SelectValue>
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                <SelectLabel>وضعیت تیکت</SelectLabel>

                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
