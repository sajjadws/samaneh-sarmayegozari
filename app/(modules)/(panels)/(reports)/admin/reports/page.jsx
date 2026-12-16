import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import Reports from "./components/reports.jsx";

export default function ActivityReport() {
  return (
    <div>
      <PageHeader
        title="گزارش فعالیت‌ها"
        description="مشاهده سوابق فعالیت‌ها و تغییرات ثبت‌شده در پنل مدیریت"
        className="mb-8"
      />
      <Reports />
    </div>
  );
}
