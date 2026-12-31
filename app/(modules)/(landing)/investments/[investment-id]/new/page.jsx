// "use client";

// import { useState } from "react";
// import Participation from "./components/participation";
// import Payment from "./components/payment";

// export default function InvestmentNewPage() {
//   const [step, setStep] = useState(1);

//   const [loading, setLoading] = useState(false);

//   const handleParticipation = async () => {
//     setLoading(true);

//     try {
//       const result = await createParticipationTransaction({
//         projectId,
//         userId,
//         amount,
//       });

//       if (!result.ok) {
//         console.error(result.message);
//         return;
//       }

//       console.log(result.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return step === 1 ? <Participation handelChangeStep={setStep} /> : <Payment />;
// }


import InvestmentNewPage from "./components/investment-new-page";

export default async function Page({ params }) {
  const routeParams = await params;
  const projectId = routeParams["investment-id"];

  return <InvestmentNewPage projectId={projectId} />;
}