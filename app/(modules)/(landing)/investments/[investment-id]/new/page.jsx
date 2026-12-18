import { PaymentModalFailed } from "./components/modal-failed";
import { PaymentModalSuccessful } from "./components/modal-successful";
import Participation from "./components/participation";
import Payment from "./components/payment";

export default function InvestmentNewPage() {
  function handelStep(step) {
    switch (step) {
      case 1:
        return <Participation />;
      case 2:
        return <Payment />;
    }
  }

  return handelStep(1);
}
