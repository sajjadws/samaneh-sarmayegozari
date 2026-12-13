"use client";

import DocumentsSteps from "./components/documents-step";
import { useState } from "react";
import "@/sass/pages/_create.scss";
import MainInfoProject from "./components/main-info-project";
import PhaseInfo from "./components/phase/phase-info";

export default function CreateProject() {
  const [currentStep, setCurrentStep] = useState(0);
  const [step, setStep] = useState(0);
  return (
    <div>
      <DocumentsSteps currentStep={currentStep} />
      <PhaseInfo setStep={setStep} />
      {step === 0 ? (
        <MainInfoProject setStep={setStep} />
      ) : step === 1 ? (
        <PhaseInfo setStep={setStep} />
      ) : (
        {/* <CompleteInformation setStep={setStep} /> */}
      )}
    </div>
  );
}
