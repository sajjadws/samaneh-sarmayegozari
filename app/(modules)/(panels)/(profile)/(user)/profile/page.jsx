"use client";

import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { useState } from "react";
import "@/sass/pages/_profille.scss";

import AsideCard from "./components/aside-card";
import InsideCard from "./components/inside-card";

export default function UserProfilePage() {
  const [step, setStep] = useState(3);

  return (
    <div className="d-flex flex-column gap-8">
      <PageHeader title="پروفایل کاربری" />
      <div className="profile-wrapper d-grid grid-2 gap-6">
        <AsideCard step={step} />
        <InsideCard setStep={setStep} />
      </div>
    </div>
  );
}
