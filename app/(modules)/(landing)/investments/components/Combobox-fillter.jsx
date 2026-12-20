"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  Combobox as ComboboxPrimitive,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/miz/themes/react/combobox/combobox";
import { IconSearch } from "@tabler/icons-react";

export function UrlCombobox({ options = [], queryKey, resetPage = true, placeholder = "انتخاب کنید..." }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryValue = searchParams.get(queryKey);

  const selectedOption = options.find((option) => option.value === queryValue) ?? null;

  function handleValueChange(option) {
    const params = new URLSearchParams(searchParams.toString());

    if (option) {
      params.set(queryKey, option.value);
    } else {
      params.delete(queryKey);
    }

    if (resetPage) {
      params.set("page", "1");
    }

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  return (
    <ComboboxPrimitive
      items={options}
      value={selectedOption}
      onValueChange={handleValueChange}
      itemToStringLabel={(option) => option?.label ?? ""}
    >
      <ComboboxInput placeholder={placeholder} showTrigger />

      <ComboboxContent>
        <ComboboxList>
          {(option) => (
            <ComboboxItem key={option.value} value={option}>
              {option.label}
            </ComboboxItem>
          )}
        </ComboboxList>

        <ComboboxEmpty>موردی یافت نشد.</ComboboxEmpty>
      </ComboboxContent>
    </ComboboxPrimitive>
  );
}
