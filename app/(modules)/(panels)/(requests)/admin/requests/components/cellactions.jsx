import { Button } from "@/miz/themes/react/button/button";
import Link from "next/link";
import { useState } from "react";

export default function CellActions({ cellData }) {
  return (
    <div>
      <Button size="sm" variant="default" className="txt-size-small radius-all-small px-2 py-2">
        مشاهده جزئیات
      </Button>
    </div>
  );
}
