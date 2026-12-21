import { cn } from "cn";
import "./count-components.scss";

export default function Count({ title, subtitle, icon }) {
  return (
    <div className="wrapper-count bg-surface-color radius-all-normal shadow-light d-flex align-items-center justify-content-space-between px-4">
      <div className="d-flex flex-column">
        <span className="secondary-text-color txt-size-small font-weight-regular">{title}</span>
        <span className="txt-size-normal text-color font-weight-semi-bold">{subtitle}</span>
      </div>
      <div
        className={cn(
          "wrapper-icon-count d-flex align-items-center justify-content-center radius-all-normal bg-secondary-light-color secondary-dark-color",
        )}
      >
        {icon}
      </div>
    </div>
  );
}
