const technicalInfo = [
  {
    id: 1,
    title: "حوزه فعالیت",
    value: "مسکن",
  },
  {
    id: 2,
    title: "محصول/خدمت",
    value: "توسعه ساخت و ساز واحدهای مسکونی",
  },
  {
    id: 3,
    title: "شرح فنی",
    value: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است.",
  },
  {
    id: 4,
    title: "محل اجرای طرح",
    value: "تهران/ایران",
  },
  {
    id: 5,
    title: "روش اجرا",
    value: "ساخت و فروش",
  },
];

export default function TechnicalInfo() {
  return (
    <div className="technical-info d-flex flex-column gap-6" dir="rtl">
      <div className="technical-info-header d-flex flex-column gap-2">
        <h2 className="primary-color font-weight-bold">اطلاعات فنی طرح</h2>
        <p className="secondary-text-color font-weight-bold txt-size-title">مشخصات اصلی و جزئیات اجرایی پروژه</p>
      </div>

      <div className="technical-info-card card d-flex flex-column bg-specific-color shadow-light radius-all-medium px-md-4 px-10 py-6">
        {technicalInfo.map((item) => (
          <div
            className="technical-info-row d-flex align-items-center flex-sm-column justify-content-space-between bw-1 bb-style-solid border-color pt-6 pb-2"
            key={item.id}
          >
            <div className="technical-info-title font-weight-bold text-color txt-size-title w-sm-100 w-50">
              {item.title}
            </div>

            <div className="technical-info-value txt-size-title secondary-text-color font-weight-bold txt-align-end w-sm-100 w-50">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
