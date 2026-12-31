// "use client";

// import { Badge } from "@/miz/themes/react";

// const projectStages = [
//   {
//     id: 1,
//     title: "مرحله اول: آماده سازی",
//     description: "تاریخ شروع و پایان مرحله",
//     status: "تکمیل شده",
//     statusType: "completed",
//   },
//   {
//     id: 2,
//     title: "مرحله دوم: اجرای طرح",
//     description: "تاریخ شروع و پایان مرحله",
//     status: "درحال اجرا",
//     statusType: "active",
//   },
//   {
//     id: 3,
//     title: "مرحله سوم: تکمیل و بهره برداری",
//     description: "تاریخ شروع و پایان مرحله",
//     status: "هنوز شروع نشده",
//     statusType: "pending",
//   },
// ];

// export default function ProjectTimeline() {
//   return (
//     <section className="section project-timeline gap-4" dir="rtl">
//       <h2 className="project-timeline-title primary-color font-weight-bold txt-size-mid-title">زمان بندی اجرای طرح</h2>

//       <div className="project-timeline-list radius-all-medium shadow-light w-100">
//         {projectStages.map((stage) => (
//           <div
//             className="project-timeline-item bw-1 border-color border-style-solid d-flex align-items-center justify-content-space-between p-4"
//             key={stage.id}
//           >
//             <div className="project-timeline-info d-flex flex-column font-weight-bold gap-2">
//               <h3 className="project-timeline-stage-title font-weight-bold title-text-color">{stage.title}</h3>

//               <p className="project-timeline-description secondary-text-color">{stage.description}</p>
//             </div>
//             <Badge variant="success">
//               <span className={`project-timeline-status project-timeline-status-${stage.statusType}`}>
//                 {stage.status}
//               </span>
//             </Badge>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }







"use client";

import { Badge } from "@/miz/themes/react/badge/badge";

const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
};

const getDateValue = (value) => {
  if (!value) return null;

  const date = new Date(value);

  if (isNaN(date.getTime())) return null;

  return Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate()
  );
};

const getStageStatus = (startDate, endDate) => {
  const start = getDateValue(startDate);
  const end = getDateValue(endDate);

  const now = new Date();

  const today = Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  if (start && end && end < start) {
    return {
      label: "زمان‌بندی نامعتبر",
      type: "unknown",
      variant: "disabled",
    };
  }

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
      <h2 className="project-timeline-title primary-color font-weight-bold txt-size-mid-title">
        زمان بندی اجرای طرح
      </h2>

      <div className="project-timeline-list radius-all-medium overflow-hidden shadow-light w-100">
        {projectStages.map((stage, index) => {
          const status = getStageStatus(stage.startDate, stage.endDate);

          const startDate = formatDate(stage.startDate);
          const endDate = formatDate(stage.endDate);

          const description = [
            stage.description,
            startDate && `شروع: ${startDate}`,
            endDate && `پایان: ${endDate}`,
          ]
            .filter(Boolean)
            .join(" | ");

          return (
            <div
              className="project-timeline-item bw-1 border-color bb-style-solid d-flex align-items-center justify-content-space-between p-4"
              key={stage.id}
            >
              <div className="project-timeline-info d-flex flex-column font-weight-bold gap-2">
                <h3 className="project-timeline-stage-title font-weight-bold title-text-color">
                  {`مرحله ${index + 1} : ${stage.title}`}
                </h3>

                <p className="project-timeline-description secondary-text-color">
                  {description || "تاریخ و توضیحات ثبت نشده است."}
                </p>
              </div>

              <Badge variant={status.variant}>
                <span
                  className={`project-timeline-status project-timeline-status-${status.type}`}
                >
                  {status.label}
                </span>
              </Badge>
            </div>
          );
        })}

        {projectStages.length === 0 && (
          <p className="p-4 secondary-text-color">
            هنوز مرحله‌ای برای این طرح ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  );
}