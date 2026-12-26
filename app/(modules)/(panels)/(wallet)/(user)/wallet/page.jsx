import { Button, DataTable, PageHeader } from "@/miz/themes/react";
import { IconCashBanknoteUp, IconMinus, IconPlus, IconStairsUp, IconWallet } from "@tabler/icons-react";
import { Suspense } from "react";
import { columns } from "./components/columns";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";

const data = [
  {
    id: 1,
    projectTitle: "طرح سرمایه‌گذاری مسکن",
    date: "1405/09/20",
    transactionType: "افزایش موجودی",
    status: "in_progress",
    amount: 50000000,
    balanceChange: "+5/000/000",
  },
  {
    id: 2,
    projectTitle: "طرح توسعه فناوری",
    date: "1405/09/19",
    transactionType: "کاهش موجودی",
    status: "fundraising",
    amount: 20000000,
    balanceChange: "-5/000/000",
  },
  {
    id: 3,
    projectTitle: "طرح انرژی خورشیدی",
    date: "1405/09/18",
    transactionType: "افزایش موجودی",
    status: "completed",
    amount: 10000000,
    balanceChange: "+5/000/000",
  },
];

const selectors = [
  {
    title: "وضعیت طرح",
    queryTitle: "projectStatus",
    options: [
      {
        title: "در حال اجرا",
        value: "in_progress",
      },
      {
        title: "در حال جذب سرمایه",
        value: "fundraising",
      },
      {
        title: "تمام شده",
        value: "completed",
      },
    ],
  },
  {
    title: "مبلغ تامین شده",
    queryTitle: "fundedAmount",
    options: [
      {
        title: "همه مبالغ",
        value: "all",
      },
      {
        title: "بدون تامین مالی",
        value: "no_funding",
      },
      {
        title: "کمتر از 500 میلیون",
        value: "under_500_million",
      },
      {
        title: "500 میلیون تا 2 میلیارد",
        value: "500_million_to_2_billion",
      },
      {
        title: "بیشتر از 2 میلیارد",
        value: "over_2_billion",
      },
    ],
  },
  {
    title: "مبلغ هدف تامین مالی",
    queryTitle: "targetAmount",
    options: [
      {
        title: "همه مبالغ",
        value: "all",
      },
      {
        title: "کمتر از 1 میلیارد",
        value: "under_1_billion",
      },
      {
        title: "1 تا 5 میلیارد",
        value: "1_to_5_billion",
      },
      {
        title: "5 تا 7 میلیارد",
        value: "5_to_7_billion",
      },
      {
        title: "بیشتر از 7 میلیارد",
        value: "over_7_billion",
      },
    ],
  },
];

export default function UserWallet() {
  return (
    <>
      <PageHeader className="mb-8" title="کیف پول" description="موجودی و گردش مالی حساب کاربری شما" />
      <div className="d-grid grid-3 grid-lg-2 grid-sm-1 mb-7 w-100 gap-4">
        <div className="wrapper-count shadow-light bg-surface-color radius-all-normal d-flex align-items-center justify-content-space-between w-100 px-4 py-4">
          <div className="d-flex flex-column gap-1">
            <span className="secondary-text-color txt-size-small font-weight-regular">مبلغ سرمایه گذاری شده</span>
            <span className="txt-size-title text-color font-weight-semi-bold">25/000/000 تومان</span>
          </div>
          <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-normal bg-danger-light-color danger-dark-color p-2">
            <IconStairsUp size={28} stroke={1.2} />
          </div>
        </div>
        <div className="wrapper-count shadow-light bg-surface-color radius-all-normal d-flex align-items-center justify-content-space-between w-100 px-4 py-4">
          <div className="d-flex flex-column gap-1">
            <span className="secondary-text-color txt-size-small font-weight-regular">موجودی کیف پول</span>
            <span className="txt-size-title text-color font-weight-semi-bold">31/800/000 تومان</span>
            <Link href={routes.panels.user.wallet.deposit}>
              <Button className="d-flex align-items-center gap-1" size="sm">
                <IconPlus />
                <span>افزایش موجودی</span>
              </Button>
            </Link>
          </div>
          <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-normal bg-success-light-color success-dark-color p-2">
            <IconWallet size={28} stroke={1.2} />
          </div>
        </div>
        <div className="wrapper-count shadow-light bg-surface-color radius-all-normal d-flex align-items-center justify-content-space-between w-100 px-4 py-4">
          <div className="d-flex flex-column gap-1">
            <span className="secondary-text-color txt-size-small font-weight-regular">موجودی قابل برداشت</span>
            <span className="txt-size-title text-color font-weight-semi-bold">5/800/000 تومان</span>
            <Link href={routes.panels.user.wallet.withdraw}>
              <Button className="d-flex align-items-center gap-1" size="sm" variant="outline">
                <IconMinus />
                <span>برداشت وجه</span>
              </Button>
            </Link>
          </div>
          <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-normal bg-warning-light-color warning-dark-color p-2">
            <IconCashBanknoteUp size={28} stroke={1.2} />
          </div>
        </div>
      </div>
      <Suspense>
        <DataTable
          title={"گردش مالی"}
          description={"لیست تراکنش‌های مالی شما در سامانه"}
          selectors={selectors}
          showRowNumber={false}
          className="radius-all-small shadow-1"
          columns={columns}
          data={data}
          showPerPage={false}
        />
      </Suspense>
    </>
  );
}
