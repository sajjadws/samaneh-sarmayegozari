import { routes } from "@/lib/routes/routes";
import { Button } from "@/miz/themes/react";
import { IconCircleCheck } from "@tabler/icons-react";
import Link from "next/link";

export function PaymentModalSuccessful() {
  return (
    <div className="d-flex flex-column bg-color gap-5 px-15 py-8">
      <div className="d-flex flex-column align-items-center gap-4">
        <div className="success-icon-wrapper radius-all-full bg-primary-light-color d-flex justify-content-center align-items-center">
          <IconCircleCheck size={70} stroke={1.1} />
        </div>
        <div className="d-flex flex-column align-items-center gap-2">
          <p className="primary-color font-weight-bold txt-size-mid-title">سرمایه گذاری با موفقیت ثبت شد!</p>
          <p className="text-color txt-size-normal">
            مبلغ سرمایه گذاری شما با موفقیت ثبت شد و وضعیت آن از طریق پنل کاربری قابل پیگیری است.
          </p>
        </div>
      </div>
      <ul className="bg-white-color radius-all-medium w-100">
        <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
          <span className="txt-size-title secondary-text-color font-weight-semi-bold">عنوان طرح</span>
          <span className="txt-size-title primary-color font-weight-semi-bold">توسعه مجموعه مسکونی</span>
        </li>
        <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
          <span className="txt-size-title secondary-text-color font-weight-semi-bold">مبلغ سرمایه گذاری شده</span>
          <span className="txt-size-title primary-color font-weight-semi-bold">10/000/000 تومان</span>
        </li>
        <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
          <span className="txt-size-title secondary-text-color font-weight-semi-bold">تعداد سهم</span>
          <span className="txt-size-title primary-color font-weight-semi-bold">50 سهم</span>
        </li>
        <li className="d-flex justify-content-space-between align-items-center w-100 p-8">
          <span className="txt-size-title secondary-text-color font-weight-semi-bold">تاریخ</span>
          <span className="txt-size-title primary-color font-weight-semi-bold">1405/01/01</span>
        </li>
      </ul>
      <div className="d-flex justify-content-space-between align-items-center w-100 gap-2">
        <Link className="grow-1" href={routes.panels.user.wallet.root}>
          <Button className="w-100">مشاهده جزئیات سرمایه گذاری</Button>
        </Link>
        <Link className="grow-1" href={routes.landing.root}>
          <Button className="w-100" variant="outline">
            بازگشت به صفحه اصلی
          </Button>
        </Link>
      </div>
    </div>
  );
}
