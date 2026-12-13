"use client";

import { useState } from "react";
import DocumentsSteps from "./components/documents-step";
import MainInfoProject from "./components/main-info-project";
import PhaseInfo from "./components/phase/phase-info";
import "@/sass/pages/_create.scss";
import TeameInfo from "./components/teams/teame-info";
import DocumentsProjects from "./components/documents-project";
import SuccessProject from "./components/success-project";

export default function CreateProject() {
  const [step, setStep] = useState(0);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    durationDate: "",
  });

  const updateField = (data) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));
  };

  return (
    <div className="d-flex flex-column gap-8">
      <DocumentsSteps currentStep={step} />

      {step === 0 && <MainInfoProject formData={formData} updateField={updateField} setStep={setStep} />}

      {step === 1 && <PhaseInfo setStep={setStep} />}

      {step === 2 && <TeameInfo formData={formData} updateField={updateField} setStep={setStep} />}

      {step === 3 && <DocumentsProjects formData={formData} updateField={updateField} setStep={setStep} />}

      {/* {step === 4 && <SuccessProject formData={formData} updateField={updateField} setStep={setStep} />} */}
    </div>
  );
}
