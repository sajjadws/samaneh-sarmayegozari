"use client";

import { useState } from "react";
import DocumentsSteps from "./components/documents-step";
import MainInfoProject from "./components/main-info-project";
import PhaseInfo from "./components/phase/phase-info";

import TeameInfo from "./components/teams/teame-info";
import DocumentsProjects from "./components/documents-project";
import SuccessProject from "./components/success-project";

export default function CreateProject() {
  const [step, setStep] = useState(0);

  const [projectId, setProjectId] = useState("cmy8xwegb00007wu8pzlnswkx");
  // const [projectId, setProjectId] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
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

      {step === 0 && <MainInfoProject projectId={projectId} setProjectId={setProjectId} formData={formData} updateField={updateField} setStep={setStep} />}

      {step === 1 && <PhaseInfo projectId={projectId} setStep={setStep} />}

      {step === 2 && <TeameInfo projectId={projectId} formData={formData} updateField={updateField} setStep={setStep} />}

      {step === 3 && <DocumentsProjects projectId={projectId} formData={formData} updateField={updateField} setStep={setStep} />}

      {step === 4 && <SuccessProject formData={formData} updateField={updateField} setStep={setStep} />}
    </div>
  );
}
