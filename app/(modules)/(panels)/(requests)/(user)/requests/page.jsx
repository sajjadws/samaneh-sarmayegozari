"use client";

import { DataTable } from "@/miz/themes/react";
import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { Suspense } from "react";
import { columns } from "./components/columns";
import { IconBrowserShare, IconWallet } from "@tabler/icons-react";
import WalletActionCard from "./components/wallet-action-card";
import { routes } from "@/lib/routes/routes";

const testData = [
  {
    tracking_code: "WP-405060",
    title: "افزایش موجودی",
    date: "1405/01/01",
    status: "approved",
  },
  {
    tracking_code: "WP-405070",
    title: "تسویه حساب",
    date: "1405/01/01",
    status: "rejected",
  },
  {
    tracking_code: "WP-405040",
    title: "تسویه حساب",
    date: "1405/01/01",
    status: "pending",
  },
];

export default function UserRequestsPage() {
  return (
    <>
      <PageHeader title="درخواست‌های من" description="مدیریت و پیگیری درخواست‌های مالی خود" className="mb-8" />
      <div className="d-flex flex-md-column align-items-strech mb-8 gap-4">
        <WalletActionCard
          title="افزایش موجودی"
          description="افزایش موجودی کیف پول از طریق کارت به کارت"
          icon={IconWallet}
          iconClassName="radius-all-normal bg-success-light-color success-regular-color p-2"
          arrowClassName=""
          className="primary-border-right shadow-1 bg-specific-color d-flex align-items-center justify-content-space-between radius-all-small primary-border-right w-100 px-6"
          href={routes.panels.user.wallet.deposit}
        />
        <WalletActionCard
          title="برداشت موجودی"
          description="ثبت درخواست برداشت از موجودی کیف پول"
          icon={IconBrowserShare}
          iconClassName="radius-all-normal bg-warning-light-color warning-regular-color p-2"
          arrowClassName=""
          className="secondary-border-right shadow-1 bg-specific-color d-flex align-items-center justify-content-space-between radius-all-small primary-border-right w-100 px-6"
          href={routes.panels.user.wallet.withdraw}
        />
      </div>
      <Suspense>
        <DataTable
          className="radius-all-small shadow-1"
          data={testData}
          columns={columns}
          showRowNumber={false}
          showPerPage={false}
        />
      </Suspense>
    </>
  );
}
