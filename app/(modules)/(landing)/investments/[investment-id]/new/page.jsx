"use client";

import { useState } from "react";
import Participation from "./components/participation";
import Payment from "./components/payment";

export default function InvestmentNewPage() {
  const [step, setStep] = useState(1);

  return step === 1 ? <Participation handelChangeStep={setStep} /> : <Payment />;
}
