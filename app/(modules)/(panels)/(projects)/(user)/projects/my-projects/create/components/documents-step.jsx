"use client";

import "@/sass/pages/_create.scss";

export default function DocumentsSteps({ currentStep = 0 }) {
  const steps = ["اطلاعات اصلی طرح", "اطلاعات فنی", "تیم مجری", "اسناد و تصاویر"];

  return (
    <div className="d-flex flex-column gap-5">
      <h2 className="txt-size-mid-titile font-weight-bold">ایجاد طرح سرمایه گذاری جدید</h2>
      <div className="documents-steps d-flex align-items-center justify-content-space-between w-100">
        {steps.map((step, index) => (
          <div key={step} className="d-flex align-items-center w-fit-content w-sm-100">
            <div
              className={`documents-step radius-all-full ${
                index < currentStep ? "completed" : index === currentStep ? "active" : "pending"
              }`}
            >
              {step}
            </div>

            {index !== steps.length - 1 && (
              <div className="documents-step-arrow position-relative d-md-none">
                <span></span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
