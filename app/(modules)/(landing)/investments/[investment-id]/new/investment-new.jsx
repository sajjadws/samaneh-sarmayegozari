"use client";

import { useState } from "react";
import Participation from "./components/participation";
import Payment from "./components/payment";
import { createParticipationTransaction } from "./actions/create-participation";
import { useSession } from "@/lib/auth/client-session";

export default function InvestmentNewPage({ projectId, project }) {
  const { data: session } = useSession();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [investment, setInvestment] = useState({
    amount: 0,
    shares: 0,
  });

  const handleParticipation = async () => {
    setLoading(true);

    try {
      const result = await createParticipationTransaction({
        projectId,
        userId: session?.user?.id,
        amount: investment.amount,
      });

      if (!result.ok) {
        console.error(result.message);
        return result;
      }

      return result;
    } finally {
      setLoading(false);
    }
  };

  return step === 1 ? (
    <Participation
      project={project}
      onContinue={(values) => {
        setInvestment(values);
        setStep(2);
      }}
    />
  ) : (
    <Payment
      project={project}
      amount={investment.amount}
      shares={investment.shares}
      onConfirm={handleParticipation}
      loading={loading}
    />
  );
}
