"use client";

import { Button } from "@/miz/themes/react/button/button";
import { IconCheck } from "@tabler/icons-react";

export default function StatusAccount() {
  return (
    <div dir="rtl" className="d-flex flex-column w-1100 gap-12 p-3">
      <div className="d-flex align-items-center justify-content-space-between px-6">
        <div className="radio-box d-flex align-items-center position-relative gap-2">
          <input
            className="position-absolute right-0 opacity-0"
            type="radio"
            id="active"
            name="statusAccount"
            // checked={statuses.active}
            // onChange={() => handleChange("active")}
            value="active"
          />
          <span className="primary-color txt-size-title font-weight-bold">فعال</span>
          <label
            className="border-color border-style-solid bw-1 d-flex align-items-center justify-content-center"
            htmlFor="active"
          >
            <IconCheck size={16} className="opacity-0" />
          </label>
        </div>
        <div className="radio-box d-flex align-items-center position-relative gap-2">
          <input
            className="position-absolute right-0 opacity-0"
            type="radio"
            id="inActive"
            name="statusAccount"
            // checked={statuses.active}
            // onChange={() => handleChange("active")}
            value="inActive"
          />
          <span className="primary-color txt-size-title font-weight-bold"> غیر فعال</span>
          <label
            className="border-color border-style-solid bw-1 d-flex align-items-center justify-content-center"
            htmlFor="inActive"
          >
            <IconCheck size={16} className="opacity-0" />
          </label>
        </div>
      </div>

      <Button
        type="button"
        // onClick={handleConfirm}
        className="w-100"
      >
        تأیید
      </Button>
    </div>
  );
}
