"use client";

import { Checkbox } from "@/miz/themes/react/checkbox/checkbox";

export default function CellActions({ value, onChange }) {
  return <Checkbox checked={value} onChange={onChange} />;
}
