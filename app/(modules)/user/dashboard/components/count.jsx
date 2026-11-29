import { cn } from "cn";
import { IconUsersGroup, IconCoins, IconClipboardCheck, IconUsers, IconStack2 } from "@tabler/icons-react";
import "./count-components.scss";

export default function Count({title, subtitle, icon, iconBoxColor}) {
  return (
    <div className="wrapper-count bg-section-color radius-all-normal d-flex align-items-center justify-content-space-between w-25 px-4">
      <div className="d-flex flex-column">
        <span className="secondary-text-color txt-size-small font-weight-regular">{title}</span>
        <sapn className="txt-size-title primary-color font-weight-semi-bold">{subtitle}</sapn>
      </div>
      <div className={cn("wrapper-icon-count d-flex align-items-center justify-content-center radius-all-normal", iconBoxColor)}>
        {icon}
      </div>
    </div>
  );
}
