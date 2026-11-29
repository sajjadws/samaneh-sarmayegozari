import CountComponents from "./components/count-components";
import RapidManagementComponents from "./components/rapid-management";
import ActionRequired from "./components/action-required";
import { MoveLeft } from "lucide-react";
import { DataTable } from "@/miz/themes/react";

export default function AdminDashboardPage() {
  return (
    <>
      <CountComponents />
      <ActionRequired />
      <div>
        <RapidManagementComponents />
        <div className="d-flex flex-column">
          <div>
            <div className="d-flex justify-content-space-between align-items-center">
              <span className="font-weight-medium txt-size-normal text-color">آخرین طرح‌های ثبت شده</span>
              <a src="#" className="d-flex gap-1">
                <span>مشاهده همه</span>
                <MoveLeft />
              </a>
            </div>
            <DataTable />
          </div>
        </div>
      </div>
    </>
  );
}
