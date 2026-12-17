import CountComponents from "./components/count-components";
import RapidManagementComponents from "./components/rapid-management";
import ActionRequired from "./components/action-required";
import LastProjectsTable from "./components/last-project-data-table/last-projects-table";
import LastTicketTable from "./components/last-ticket-data-table/last-ticket-table";
import { ChartPieDonutText } from "@/miz/themes/react/pie-chart/pie-chart";
import { Suspense } from "react";
import "@/sass/pages/_dashboard.scss";

export default function AdminDashboardPage() {
  return (
    <div id="admin-dashboard" className="d-flex flex-column gap-6">
      <CountComponents />
      <div className="d-flex flex-lg-column gap-6">
        <ActionRequired className="w-lg-100 w-45" />
        <Suspense fallback={<p>درحال بارگزاری</p>}>
          <ChartPieDonutText className="w-lg-100 radius-all-normal" />
        </Suspense>
      </div>
      <div className="d-flex align-items-start flex-lg-column w-100 gap-4">
        <div className="d-flex flex-column w-lg-100 w-70">
          <div className="d-flex flex-column gap-5">
            <Suspense fallback={<p>درحال بارگزاری</p>}>
              <LastProjectsTable headerTitle={"آخرین طرح‌های ثبت شده"} />
            </Suspense>
            <Suspense fallback={<p>درحال بارگزاری</p>}>
              <LastTicketTable headerTitle={"آخرین تیکت ها"} />
            </Suspense>
          </div>
        </div>
        <RapidManagementComponents />
      </div>
    </div>
  );
}
