"use client";

import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { useState } from "react";
import "@/sass/pages/_profille.scss";

import AsideCard from "./components/aside-card";
import InsideCard from "./components/inside-card";

export default function UserProfileLayout({ children }) {
  const [step, setStep] = useState(1);

  return (
    <div className="d-flex flex-column gap-8">
      <PageHeader title="پروفایل کاربری" />
      <div className="profile-wrapper d-flex flex-xl-column gap-6">
        <AsideCard step={step} />
        <InsideCard setStep={setStep} step={step} />
      </div>
    </div>
  );
}
