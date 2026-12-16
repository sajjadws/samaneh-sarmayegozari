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
      case 3:
        return <PaymentModalSuccessful />;
      case 4:
        return <PaymentModalFailed />;
    }
  }

<<<<<<< HEAD
  return handelStep(1);
=======
  return handelStep(4);
>>>>>>> a51420aa43bcfc054ad4f38343be6ee71eb5fe73
}
