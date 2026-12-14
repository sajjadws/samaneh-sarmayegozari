import { Button } from "@/miz/themes/react";
import { IconCircleCheck } from "@tabler/icons-react";

export function PaymentModalSuccessful() {
  return (
    <div className="d-flex flex-column py-8 px-15 gap-5">
      <div className="d-flex flex-column align-items-center gap-4">
        <div className="w-fit-content aspect-ratio-1x1 overflow-hidden bg-primary-light-color radius-all-full border-style-solid bw-3 border-on-primary-color shadow-1 p-3">
          <IconCircleCheck size={50} />
        </div>
        <div className="d-flex flex-column align-items-center gap-2">
          <p className="primary-color font-weight-bold txt-size-mid-title">سرمایه گذاری با موفقیت ثبت شد!</p>
          <p className="text-color txt-size-normal">مبلغ سرمایه گذاری شما با موفقیت ثبت شد و وضعیت آن از طریق پنل کاربری قابل پیگیری است.</p>
        </div>
      </div>
      <ul className="w-100">
        <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
          <span className="txt-size-title secondary-text-color font-weight-semi-bold">عنوان طرح</span>
          <span className="txt-size-title primary-color font-weight-semi-bold">توسعه مجموعه مسکونی</span>
        </li>
        <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
          <span className="txt-size-title secondary-text-color font-weight-semi-bold">مبلغ سرمایه گذاری شده</span>
          <span className="txt-size-title primary-color font-weight-semi-bold">10/000/000 تومان</span>
        </li>
        <li className="d-flex justify-content-space-between align-items-center w-100 p-8">
          <span className="txt-size-title secondary-text-color font-weight-semi-bold">تعداد سهم</span>
          <span className="txt-size-title primary-color font-weight-semi-bold">50 سهم</span>
        </li>
      </ul>
      <div className="w-100 d-flex justify-content-space-between align-items-center gap-2">
        <Button className="grow-1">مشاهده جزئیات سرمایه گذاری</Button>
        <Button className="grow-1" variant="outline">مشاهده جزئیات سرمایه گذاری</Button>
      </div>
    </div>
  );
}
