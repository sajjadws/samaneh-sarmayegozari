import { cn } from "cn";
import { IconLoader2 } from "@tabler/icons-react";

export function PageLoader({ className }) {
  return (
    <div className="loader-wrapper">
      <IconLoader2 size={45} role="status" aria-label="Loading" className={cn("loader-icon", className)} />
      <p className="txt-size-normal">در حال بارگذاری...</p>
    </div>
  );
}
