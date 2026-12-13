"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/miz/themes/react/input/input";

export default function UrlRangeFilter({
  fromKey = "targetAmountFrom",
  toKey = "targetAmountTo",
  title = "مبلغ هدف",
  resetPage = true,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [from, setFrom] = useState(searchParams.get(fromKey) ?? "");
  const [to, setTo] = useState(searchParams.get(toKey) ?? "");

  // هماهنگ کردن ورودی‌ها با URL
  useEffect(() => {
    setFrom(searchParams.get(fromKey) ?? "");
    setTo(searchParams.get(toKey) ?? "");
  }, [searchParams, fromKey, toKey]);

  // اعمال فیلتر با کمی تأخیر بعد از تایپ
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (from) {
        params.set(fromKey, from);
      } else {
        params.delete(fromKey);
      }

      if (to) {
        params.set(toKey, to);
      } else {
        params.delete(toKey);
      }

      if (resetPage) {
        params.set("page", "1");
      }

      const query = params.toString();

      if (query !== searchParams.toString()) {
        router.replace(query ? `${pathname}?${query}` : pathname, {
          scroll: false,
        });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [from, to, fromKey, toKey, resetPage, pathname, router, searchParams]);

  return (
    <div className="d-flex align-items-center h-100 gap-1">
      <span className="">{title} از:</span>

      <Input
        type="number"
        min="0"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        className="your-input-class h-100"
      />
      <span>تا:</span>

      <Input
        type="number"
        min="0"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        className="your-input-class h-100"
      />
    </div>
  );
}
