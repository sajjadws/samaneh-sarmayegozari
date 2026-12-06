import { cn } from "cn";
import { IconLoader2 } from "@tabler/icons-react";

function Spinner({ className, size = "default", label = "Loading", icon, ...props }) {
  return (
    <span data-slot="spinner" data-size={size} className={cn("spinner", className)} role="status" {...props}>
      {icon || <IconLoader2 aria-hidden="true" />}

      <span className="spinner-sr-only">{label}</span>
    </span>
  );
}

export { Spinner };
