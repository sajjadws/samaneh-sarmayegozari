"use client";

import "@/sass/pages/_create.scss";

export default function DocumentsSteps({ currentStep = 0 }) {
  const steps = ["اطلاعات اصلی طرح", "اطلاعات فنی", "تیم مجری", "اسناد و تصاویر"];

  return (
    <div className="documents-steps-wrapper d-flex justify-content-center w-100 gap-12">
      <div className="documents-steps w-xl-90 w-lg-100 w-70" dir="rtl">
        {steps.map((step, index) => {
          const completed = index < currentStep;
          const active = index === currentStep;

          return (
            <div className="documents-step-item" key={step}>
              <div className={`documents-step-circle ${completed ? "completed" : active ? "active" : "pending"}`}>
                {completed ? "✓" : index + 1}
              </div>

              <div className="documents-step-content">
                <span className={`documents-step-title ${active || completed ? "active" : ""}`}>{step}</span>

                <div className={`documents-step-line ${active || completed ? "active" : ""}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
