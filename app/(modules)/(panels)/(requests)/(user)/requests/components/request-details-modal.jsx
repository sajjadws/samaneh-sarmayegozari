function RequestInfo({}) {
  return (
    <div className="d-flex flex-column w-100 gap-4 p-4">
      <h3 className="title-text-color font-weight-bold">اطلاعات درخواست</h3>

      <div className="d-flex flex-column gap-4">
        <div className="d-flex align-items-center justify-content-space-between">
          <span className="text-secondary">نوع درخواست:</span>
          <span>{}</span>
        </div>

        <div className="d-flex align-items-center justify-content-space-between">
          <span className="text-secondary">مبلغ درخواست:</span>
          <span>{} تومان</span>
        </div>

        <div className="d-flex align-items-center justify-content-space-between">
          <span className="text-secondary">تاریخ ثبت:</span>
          <span>{}</span>
        </div>

        <div className="d-flex align-items-center justify-content-space-between">
          <span className="text-secondary">وضعیت:</span>
          <span className="">{}</span>
        </div>
      </div>
    </div>
  );
}

export default RequestInfo;
