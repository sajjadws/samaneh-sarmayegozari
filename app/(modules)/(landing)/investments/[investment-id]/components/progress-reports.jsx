"use client";

import { formatDate } from "@/lib/helpers/format-date";


export default function ProgressReports({ project }) {
  const progressReports = project?.progressReports ?? [];
  return (
    <div className="progress-reports d-flex flex-column gap-6" dir="rtl">
      <div className="progress-reports-header d-flex flex-column gap-2">
        <h2 className="primary-color font-weight-bold">
          گزارش پیشرفت طرح
        </h2>

        <p className="secondary-text-color font-weight-bold txt-size-title">
          گزارش‌های ثبت شده از روند اجرای طرح
        </p>
      </div>

      <div className="progress-reports-list d-flex flex-column gap-6">
        {progressReports.length > 0 ? (
          progressReports.map((report, index) => (
            <article
              className="progress-report-card card d-flex flex-column shadow-light gap-4 p-10"
              key={report.id}
            >
              <div className="progress-report-title txt-size-title d-flex align-items-center flex-sm-column gap-1">
                <span className="font-weight-bold text-color">
                  گزارش ({index + 1})
                </span>

                <h3 className="font-weight-black text-color">
                  {report.title}
                </h3>
              </div>

              <div className="progress-report-date secondary-text-color txt-size-title">
                تاریخ ثبت: {formatDate(report.createdAt)}
              </div>

              <p className="progress-report-description font-weight-bold text-color txt-size-title">
                {report.description}
              </p>
            </article>
          ))
        ) : (
          <p className="secondary-text-color txt-size-title">
            هنوز گزارشی برای این طرح ثبت نشده است.
          </p>
        )}
      </div>
    </div>
  );
}