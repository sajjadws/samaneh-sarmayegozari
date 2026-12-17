const progressReports = [
  {
    id: 1,
    title: "عنوان گزارش",
    date: "1405/01/01",
    description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ. لورم ایپسوم متن ساختگی با تولید سادگی",
  },
  {
    id: 2,
    title: "عنوان گزارش",
    date: "1405/01/01",
    description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ. لورم ایپسوم متن ساختگی با تولید سادگی",
  },
];

export default function ProgressReports() {
  return (
    <div className="progress-reports d-flex flex-column gap-6" dir="rtl">
      <div className="progress-reports-header d-flex flex-column gap-2">
        <h2 className="primary-color font-weight-bold">گزارش پیشرفت طرح</h2>
        <p className="secondary-text-color font-weight-bold txt-size-title">گزارش‌های ثبت شده از روند اجرای طرح</p>
      </div>

      <div className="progress-reports-list d-flex flex-column gap-6">
        {progressReports.map((report, index) => (
          <article className="progress-report-card card d-flex flex-column shadow-light gap-4 p-10" key={report.id}>
            <div className="progress-report-title txt-size-title d-flex align-items-center flex-sm-column gap-1 pt-6">
              <span className="font-weight-bold text-color">گزارش ({index + 1})</span>
              <h3 className="font-weight-black text-color">{report.title}</h3>
            </div>

            <div className="progress-report-date secondary-text-color txt-size-title">تاریخ ثبت: {report.date}</div>

            <p className="progress-report-description font-weight-bold text-color txt-size-title pb-12">
              {report.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
