"use client";

import { getDateValue, formatDate } from "@/lib/helpers/format-date";
import { Badge } from "@/miz/themes/react/badge/badge";
import { cn } from "cn";

const getStageStatus = (startDate, endDate) => {
  const start = getDateValue(startDate);
  const end = getDateValue(endDate);

  const now = new Date();

  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

  if (end && today > end) {
    return {
      label: "تکمیل شده",
      type: "completed",
      variant: "success",
    };
  }

  if (start && today < start) {
    return {
      label: "هنوز شروع نشده",
      type: "pending",
      variant: "disabled",
    };
  }

  if (start && today >= start && (!end || today <= end)) {
    return {
      label: "در حال اجرا",
      type: "active",
      variant: "warning",
    };
  }

  return {
    label: "زمان‌بندی نامشخص",
    type: "unknown",
    variant: "disabled",
  };
};

export default function ProjectTimeline({ project }) {
  const projectStages = project?.phases ?? [];

  return (
    <section className="section project-timeline gap-4" dir="rtl">
      <h2 className="project-timeline-title primary-color font-weight-bold txt-size-mid-title">زمان بندی اجرای طرح</h2>

      <div className="project-timeline-list bg-card-color radius-all-medium shadow-light w-100 overflow-hidden">
        {projectStages.map((stage, index) => {
          const status = getStageStatus(stage.startDate, stage.endDate);

          const startDate = formatDate(stage.startDate);
          const endDate = formatDate(stage.endDate);

          const descriptions = [
            stage.description,
            startDate && `شروع: ${startDate}`,
            endDate && `پایان: ${endDate}`,
          ].filter(Boolean);

          const description = (joiner) => {
            return descriptions.map((item, index) => (
              <span key={index}>
                {index > 0 && joiner}
                {item}
              </span>
            ));
          };

          return (
            <div
              className={cn(
                "project-timeline-item d-flex align-items-center justify-content-space-between p-4",
                projectStages.length - 1 === index && "bw-1 border-color bb-style-solid",
              )}
              key={stage.id}
            >
              <div className="project-timeline-info d-flex flex-column font-weight-bold gap-2">
                <h3 className="project-timeline-stage-title font-weight-bold title-text-color">
                  {`مرحله ${index + 1} : ${stage.title}`}
                </h3>

                <p className="project-timeline-description secondary-text-color">{description(" | ")}</p>
              </div>

              <Badge variant={status.variant}>
                <span className={`project-timeline-status project-timeline-status-${status.type}`}>{status.label}</span>
              </Badge>
            </div>
          );
        })}

        {projectStages.length === 0 && (
          <p className="secondary-text-color p-4">هنوز مرحله‌ای برای این طرح ثبت نشده است.</p>
        )}
      </div>
    </section>
  );
}
