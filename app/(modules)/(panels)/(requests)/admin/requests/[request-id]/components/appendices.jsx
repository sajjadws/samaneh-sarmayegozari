import { Separator } from "@/miz/themes/react";
import { IconFile } from "@tabler/icons-react";

export default function Appendices() {
  return (
    <div className="shadow-light radius-all-normal bg-card-color d-flex flex-column gap-5 p-5">
      <div className="d-flex flex-column gap-2">
        <p className="txt-size-title font-weight-semi-bold text-color">پیوست‌ها</p>
        <Separator />
      </div>
      <div className="d-flex align-items-center justify-content-space-between">
        <p className="secondary-text-color txt-size-normal font-weight-semi-bold">تصویر:</p>
        <div className="d-flex align-items-center bg-primary-light-color radius-all-normal gap-4 px-3 py-2">
          <div className="d-flex flex-column gap-2">
            <p className="txt-size-subtitle text-color">transfer.png</p>
            <span className="secondary-text-color txt-size-small">1.2 MB</span>
          </div>
          <IconFile stroke={1.2} />
        </div>
      </div>
    </div>
  );
}
