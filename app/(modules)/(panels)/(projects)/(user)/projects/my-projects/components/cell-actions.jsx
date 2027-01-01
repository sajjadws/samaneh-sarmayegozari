"use client";

import { useState } from "react";
import Link from "next/link";

import { Button, Modal } from "@/miz/themes/react";
import { routes } from "@/lib/routes/routes";

import FormProgressReport from "./form-progress-report";

export default function CellActions({ cellData }) {
  const [doOpen, setDoOpen] = useState(false);

  const project = cellData.row.original;

  return (
    <>
      <div className="d-flex align-items-center gap-2">
        <Link href={routes.landing.investments.details(project.id)}>
          <Button size="sm" variant="default">
            مشاهده جزئیات
          </Button>
        </Link>

        <Button
          size="sm"
          variant="outline"
          onClick={() => setDoOpen(true)}
        >
          ثبت گزارش پیشرفت
        </Button>
      </div>

      <Modal
        title="ثبت گزارش پیشرفت"
        isOpen={doOpen}
        onClose={() => setDoOpen(false)}
        className="radius-all-large bg-color"
      >
        <FormProgressReport
          projectId={project.id}
          onCancel={() => setDoOpen(false)}
          onSuccess={() => setDoOpen(false)}
        />
      </Modal>
    </>
  );
}