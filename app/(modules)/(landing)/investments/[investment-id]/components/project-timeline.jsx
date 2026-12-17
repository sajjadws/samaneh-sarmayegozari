"use client";

import { Badge } from "@/miz/themes/react/badge/badge";

// اطلاعات مراحل اجرای طرح
const projectStages = [
  {
    id: 1,
    title: "مرحله اول: آماده سازی",
    description: "تاریخ شروع و پایان مرحله",
    status: "تکمیل شده",
    statusType: "completed",
  },
  {
    id: 2,
    title: "مرحله دوم: اجرای طرح",
    description: "تاریخ شروع و پایان مرحله",
    status: "درحال اجرا",
    statusType: "active",
  },
  {
    id: 3,
    title: "مرحله سوم: تکمیل و بهره برداری",
    description: "تاریخ شروع و پایان مرحله",
    status: "هنوز شروع نشده",
    statusType: "pending",
  },
];

export default function ProjectTimeline() {
  return (
    <section className="section project-timeline gap-4" dir="rtl">
      <h2 className="project-timeline-title primary-color font-weight-bold txt-size-mid-title">زمان بندی اجرای طرح</h2>

      <div className="project-timeline-list radius-all-medium shadow-light w-100">
        {projectStages.map((stage) => (
          <div
            className="project-timeline-item bw-1 border-color border-style-solid d-flex align-items-center justify-content-space-between p-4"
            key={stage.id}
          >
            <div className="project-timeline-info d-flex flex-column font-weight-bold gap-2">
              <h3 className="project-timeline-stage-title font-weight-bold title-text-color">{stage.title}</h3>

              <p className="project-timeline-description secondary-text-color">{stage.description}</p>
            </div>
            <Badge variant="success">
              <span className={`project-timeline-status project-timeline-status-${stage.statusType}`}>
                {stage.status}
              </span>
            </Badge>
          </div>
        ))}
      </div>
    </section>
  );
}
