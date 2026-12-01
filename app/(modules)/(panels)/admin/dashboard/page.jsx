import CountComponents from "./components/count-components";
import RapidManagementComponents from "./components/rapid-management";
import ActionRequired from "./components/action-required";
import { MoveLeft } from "lucide-react";
import DataTableDashboard from "./components/data-table-dashbord";
import ChartPieDonutText from "@/miz/themes/react/pie-chart/chart";

export default function AdminDashboardPage() {
  return (
    <div className="d-flex flex-column gap-6">
      <CountComponents />
      <div className="d-flex gap-6">
        <ActionRequired />
        <ChartPieDonutText />
      </div>
      <div className="d-flex w-100 gap-4">
        <div className="d-flex flex-column w-70">
          <div className="d-flex flex-column gap-5">
            <DataTableDashboard headerTitle={"آخرین طرح‌های ثبت شده"} />
            <DataTableDashboard headerTitle={"آخرین تیکت ها"} />
          </div>
        </div>
        <RapidManagementComponents />
      </div>
    </div>
  );
}
