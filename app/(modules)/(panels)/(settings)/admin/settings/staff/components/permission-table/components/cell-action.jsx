"use client";

import { IconCheck } from "@tabler/icons-react";

export default function CellActions({ permission, action, checked, onChange }) {
  const inputId = `${permission.id}-${action.id}`;

  return (
    <div className="radio-box d-flex align-items-center position-relative gap-2">
      <input
        type="checkbox"
        id={inputId}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="position-absolute right-0 opacity-0"
      />

      <label
        htmlFor={inputId}
        className="border-color border-style-solid bw-1 d-flex align-items-center justify-content-center"
      >
        <IconCheck size={16} className={checked ? "opacity-100" : "opacity-0"} />
      </label>
    </div>
  );
}
