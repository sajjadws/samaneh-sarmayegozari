import { Button } from "@/miz/themes/react";
import { IconAlertCircle } from "@tabler/icons-react";

export function PaymentModalFailed() {
  return (
    <div className="d-flex flex-column gap-5 px-15 py-8">
      <div className="d-flex flex-column align-items-center gap-4">
        <div className="w-fit-content aspect-ratio-1x1 bg-danger-light-color danger-regular-color radius-all-full border-style-solid bw-3 border-on-primary-color shadow-1 overflow-hidden p-3">
          <IconAlertCircle size={50} />
        </div>
        <div className="d-flex flex-column align-items-center gap-2">
          <p className="primary-color font-weight-bold txt-size-mid-title">پرداخت ناموفق بود!</p>
          <p className="text-color txt-size-normal">متاسفانه پرداخت شما به دلایلی با خطا مواجه شد.</p>
        </div>
      </div>
      <div className="d-flex justify-content-center w-100 bg-danger-light-color radius-all-normal">
        <p className="danger-regular-color txt-size-title py-10">موجودی کیف پول کافی نیست!َ</p>
      </div>
      <p className="w-100 txt-align-center txt-size-normal text-color">برای ادامه فرآیند سرمایه گذاری، لطفا مبلغ موردنیاز را به کیف پول خود واریز نمایید.</p>
      <div className="d-flex justify-content-space-between align-items-center w-100 gap-2">
        <Button className="grow-1" variant="danger">مشاهده جزئیات سرمایه گذاری</Button>
        <Button className="grow-1" variant="success">
          مشاهده جزئیات سرمایه گذاری
        </Button>
      </div>
    </div>
  );
}
