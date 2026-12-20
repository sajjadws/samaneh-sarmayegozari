import { cn } from "cn";
import "@/sass/pages/_projects.scss";

export default function Count({ title, subtitle, icon, iconBoxColor }) {
  return (
    <div
      id="count-projects "
      className="wrapper-count bg-card-color radius-all-normal shadow-light d-flex align-items-center justify-content-space-between px-4 py-6"
    >
      <div className="d-flex flex-column">
        <span className="secondary-text-color txt-size-small font-weight-regular">{title}</span>
        <span className="txt-size-title primary-color font-weight-semi-bold">{subtitle}</span>
      </div>
      <div
        className={cn(
          "wrapper-icon-count d-flex align-items-center justify-content-center radius-all-normal",
          iconBoxColor,
        )}
      >
        {icon}
      </div>
    </div>
  );
}
