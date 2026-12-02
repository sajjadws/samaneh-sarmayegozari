import { cn } from "cn"
import { IconLoader2 } from "@tabler/icons-react";

export default function PageLoader({ className, ...props }) {
  return (
    <div class="loader-wrapper">
      <IconLoader2
        size={45}
        role="status"
        aria-label="Loading"
        className={cn("loader-icon", className)}
        {...props}
      />
      <p className="txt-size-normal">
          در حال بارگذاری...
      </p>
    </div>
  )
}
