import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import Reports from "./components/reports";

export default function ActivityReport() {
  return (
    <>
      <PageHeader
        title="گزارش فعالیت‌ها"
        description="مشاهده سوابق فعالیت‌ها و تغییرات ثبت‌شده در پنل مدیریت"
        className="mb-4"
      />
      <Reports />
    </>
  );
}
