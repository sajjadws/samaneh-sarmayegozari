"use client";

import { Calendar, PageHeader } from "@/miz/themes/react";
import SectionCounts from "./components/section-count";
import { Suspense } from "react";
import { faIR } from "date-fns/locale";
import { IconArrowLeft } from "@tabler/icons-react";
import EmptyDataTable from "./components/empty-data-table";

export default function AdminDashboardPage() {
  return (
    <div className="d-flex flex-column h-100vh gap-5">
      <PageHeader showBackLink={false} title="سلام کاربر عزیز!" description="وضعیت سرمایه گذاری‌های شما در یک نگاه." />
      <SectionCounts />
      <div className="d-flex justify-content-space-between flex-lg-column align-items-lg-center w-100 gap-4">
        <div className="d-flex flex-column justify-content-space-between order-lg-2 w-100 gap-4">
          <EmptyDataTable
            headerTitle={"طرح های جاری من"}
            title={"هنوز طرحی ثبت نکرده اید!"}
            description={"برای شروع سرمایه گذاری، اولین طرح مورد نظر خود را انتخاب کنید."}
            imageSrc="/media/images/6105eff2-fb6a-4748-94be-be1e634d4b67 2.png"
            buttonContent={
              <>
                مشاهده طرح ها
                <IconArrowLeft />
              </>
            }
          />
          <EmptyDataTable
            headerTitle={"آخرین تراکنش ها"}
            title={"هنوز تراکنشی ثبت نشده است"}
            description={"به زودی تراکنش های شما در این بخش نمایش داده میشود."}
            imageSrc="/media/images/6105eff2-fb6a-4748-94be-be1e634d4b67 1.png"
          />
        </div>
        <Suspense>
          <Calendar className="order-lg-1 shadow-light" lang="fa-IR" locale={faIR} />
        </Suspense>
      </div>
    </div>
  );
}
